import { SEED_UNREAD } from '../data/seed'

export const initialState = {
  messages: [],
  draft: '',
  unreadCount: SEED_UNREAD,
  loaded: false
}

export function messagesReducer(state, action) {
  switch (action.type) {
    case 'LOAD':
      return { ...state, messages: action.messages, loaded: true }

    case 'SET_DRAFT':
      return { ...state, draft: action.text }

    case 'CLEAR_DRAFT':
      return { ...state, draft: '' }

    case 'SEND_OPTIMISTIC':
      return {
        ...state,
        messages: [
          ...state.messages,
          { id: action.tempId, text: action.text, status: 'sending', createdAt: null, edited: false }
        ]
      }

    case 'SEND_OK':
      return {
        ...state,
        messages: state.messages.map(m => m.id === action.tempId
          ? {
              ...m,
              status: 'sent',
              id: action.id || m.id,
              createdAt: action.createdAt !== undefined ? action.createdAt : m.createdAt
            }
          : m)
      }

    case 'SEND_FAIL':
      return {
        ...state,
        messages: state.messages.map(m => m.id === action.tempId ? { ...m, status: 'failed' } : m)
      }

    case 'EDIT_OPTIMISTIC':
      return {
        ...state,
        messages: state.messages.map(m => m.id === action.id ? { ...m, text: action.text } : m)
      }

    case 'EDIT_OK':
      return {
        ...state,
        messages: state.messages.map(m => m.id === action.id ? { ...m, edited: true } : m)
      }

    case 'EDIT_FAIL':
      return {
        ...state,
        messages: state.messages.map(m => m.id === action.id ? { ...m, text: action.text } : m)
      }

    case 'MARK_READ':
      return { ...state, unreadCount: 0 }

    default:
      return state
  }
}
