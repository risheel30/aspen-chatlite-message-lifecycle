const apiFetch = async (path, opts = {}) => {
  const init = { method: opts.method || 'GET' }
  if (opts.body !== undefined) {
    init.headers = { 'Content-Type': 'application/json' }
    init.body = JSON.stringify(opts.body)
  }
  const res = await fetch(path, init)
  let body = null
  try {
    body = await res.json()
  } catch (e) {
    body = null
  }
  return { ok: res.ok, status: res.status, body }
}

export const fetchMessages = () => apiFetch('/api/messages')

export const sendMessage = (text) => apiFetch('/api/messages', { method: 'POST', body: { text } })

export const editMessage = (id, text) => apiFetch('/api/messages/' + id, { method: 'PATCH', body: { text } })

export const markRead = (convId) => apiFetch('/api/conversations/' + convId + '/read', { method: 'POST' })
