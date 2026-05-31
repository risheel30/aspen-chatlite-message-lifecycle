export function MessageComposer({ draft, onChangeDraft, onSend, onClearDraft }) {
  function handleSend() {
    onSend(draft)
  }

  function onKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      onClearDraft()
    } else if (e.key === 'Escape') {
      handleSend()
    }
  }

  return (
    <div className="composer" data-testid="composer">
      <textarea
        data-testid="composer-input"
        value={draft}
        onChange={(e) => onChangeDraft(e.target.value)}
        onKeyDown={onKeyDown}
      />
      <button data-testid="composer-send" onClick={handleSend}>Send</button>
    </div>
  )
}
