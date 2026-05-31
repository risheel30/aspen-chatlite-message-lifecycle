import { http, HttpResponse, delay } from 'msw'
import { store } from './store'

let activeDelay = 0

export const setHandlerDelay = (ms) => {
  activeDelay = Number(ms) || 0
}

const wait = async () => {
  if (activeDelay > 0) {
    await delay(activeDelay)
  }
}

export const handlers = [
  http.get('/api/messages', async () => {
    await wait()
    return HttpResponse.json(store.list())
  }),

  http.post('/api/messages', async ({ request }) => {
    await wait()
    const body = await request.json()
    const msg = store.add(body.text)
    return HttpResponse.json(msg, { status: 201 })
  }),

  http.patch('/api/messages/:id', async ({ request, params }) => {
    await wait()
    const body = await request.json()
    const result = store.patch(params.id, body)
    if (!result.ok) {
      return HttpResponse.json(result.body, { status: result.status })
    }
    return HttpResponse.json(result.body)
  }),

  http.delete('/api/messages/:id', async ({ params }) => {
    await wait()
    const result = store.remove(params.id)
    if (!result.ok) {
      return HttpResponse.json({ error: 'not found' }, { status: 404 })
    }
    return HttpResponse.json({ ok: true })
  }),

  http.post('/api/conversations/:id/read', async () => {
    await wait()
    return HttpResponse.json(store.markRead())
  })
]
