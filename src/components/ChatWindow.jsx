import { useReducer, useEffect } from 'react'
import { messagesReducer, initialState } from '../store/messagesReducer'
import { fetchMessages } from '../api/chatClient'
import { useSendMessage } from '../hooks/useSendMessage'
import { useEditMessage } from '../hooks/useEditMessage'
import { useReadReceipts } from '../hooks/useReadReceipts'
import { MessageList } from './MessageList'
import { MessageComposer } from './MessageComposer'
import { CONVERSATION_ID } from '../data/seed'

export function ChatWindow() {
  const [state, dispatch] = useReducer(messagesReducer, initialState)
  const send = useSendMessage(dispatch)
  const edit = useEditMessage(dispatch)
  useReadReceipts(CONVERSATION_ID, dispatch)

  useEffect(() => {
    let active = true
    fetchMessages().then((res) => {
      if (active && res.ok) {
        dispatch({ type: 'LOAD', messages: res.body.messages })
      }
    })
    return () => { active = false }
  }, [])

  const onChangeDraft = (text) => dispatch({ type: 'SET_DRAFT', text })
  const onClearDraft = () => dispatch({ type: 'CLEAR_DRAFT' })

  return (
    <div className="chat-window" data-testid="chat-window">
      <header className="chat-header" data-testid="chat-header">
        <span>chatlite</span>
        <span className="unread-badge" data-testid="unread-badge">{state.unreadCount}</span>
      </header>
      <MessageList
        messages={state.messages}
        editState={{ editingId: edit.editingId, draftText: edit.draftText }}
        onStartEdit={edit.startEdit}
        onChangeEdit={edit.changeEdit}
        onSaveEdit={edit.saveEdit}
        onCancelEdit={edit.cancelEdit}
      />
      <MessageComposer
        draft={state.draft}
        onChangeDraft={onChangeDraft}
        onSend={send}
        onClearDraft={onClearDraft}
      />
    </div>
  )
}
