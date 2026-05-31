import { SEED_MESSAGES, SEED_UNREAD } from '../data/seed'

let nextId = 100

const clone = (v) => JSON.parse(JSON.stringify(v))

export const createStore = () => {
  const state = {
    messages: clone(SEED_MESSAGES),
    unread: SEED_UNREAD
  }

  const list = () => ({ messages: clone(state.messages), unreadCount: state.unread })

  const add = (text) => {
    nextId += 1
    const msg = {
      id: 'srv-' + nextId,
      text,
      status: 'sent',
      createdAt: '2026-02-02T12:00:00.000Z',
      edited: false
    }
    state.messages.push(msg)
    return clone(msg)
  }

  const patch = (id, body) => {
    const msg = state.messages.find(m => m.id === id)
    if (!msg) return { ok: false, status: 404, body: { error: 'not found' } }
    if (typeof body.text === 'string') {
      msg.text = body.text
      msg.edited = true
    }
    return { ok: true, status: 200, body: clone(msg) }
  }

  const remove = (id) => {
    const before = state.messages.length
    state.messages = state.messages.filter(m => m.id !== id)
    return { ok: state.messages.length < before }
  }

  const markRead = () => {
    state.unread = 0
    return { unreadCount: 0 }
  }

  const resetTo = (messages, unread) => {
    state.messages = clone(messages || SEED_MESSAGES)
    state.unread = unread === undefined ? SEED_UNREAD : unread
  }

  return { list, add, patch, remove, markRead, resetTo, _raw: state }
}

export const store = createStore()
