import { render, screen, fireEvent, within } from '@testing-library/react'
import App from '../src/App'
import { server } from '../src/server/testServer'
import { store } from '../src/server/store'
import { setHandlerDelay } from '../src/server/handlers'

beforeAll(() => server.listen({ onUnhandledRequest: 'error' }))
afterEach(() => {
  server.resetHandlers()
  store.resetTo()
  setHandlerDelay(0)
})
afterAll(() => server.close())

describe('chatlite smoke', () => {
  test('app shell renders with header', async () => {
    render(<App />)
    expect(await screen.findByTestId('app-shell')).toBeInTheDocument()
    expect(screen.getByTestId('chat-header')).toHaveTextContent('chatlite')
  })

  test('seeded messages load and render', async () => {
    render(<App />)
    expect(await screen.findByText('hey are we still on for the demo')).toBeInTheDocument()
    expect(screen.getByText('yes pushing the build now')).toBeInTheDocument()
    expect(screen.getByText('great see you at noon')).toBeInTheDocument()
  })

  test('composer renders input and send button', async () => {
    render(<App />)
    await screen.findByTestId('app-shell')
    expect(screen.getByTestId('composer-input')).toBeInTheDocument()
    expect(screen.getByTestId('composer-send')).toBeInTheDocument()
  })

  test('typing updates the draft value', async () => {
    render(<App />)
    await screen.findByTestId('app-shell')
    const input = screen.getByTestId('composer-input')
    fireEvent.change(input, { target: { value: 'hello there' } })
    expect(input).toHaveValue('hello there')
  })

  test('sending a message shows it in the list', async () => {
    render(<App />)
    await screen.findByText('hey are we still on for the demo')
    const input = screen.getByTestId('composer-input')
    fireEvent.change(input, { target: { value: 'on my way' } })
    fireEvent.click(screen.getByTestId('composer-send'))
    const list = screen.getByTestId('message-list')
    expect(await within(list).findByText('on my way')).toBeInTheDocument()
  })

  test('a seeded message shows an edit button', async () => {
    render(<App />)
    await screen.findByText('hey are we still on for the demo')
    expect(screen.getByTestId('edit-srv-1')).toBeInTheDocument()
  })
})
