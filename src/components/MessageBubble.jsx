export function MessageBubble({ message, isEditing, draftText, onStartEdit, onChangeEdit, onSaveEdit, onCancelEdit }) {
  if (isEditing) {
    return (
      <div className="bubble" data-testid={'bubble-' + message.id} data-msg-id={message.id}>
        <input
          data-testid={'edit-input-' + message.id}
          value={draftText}
          onChange={(e) => onChangeEdit(e.target.value)}
        />
        <button data-testid={'edit-save-' + message.id} onClick={onSaveEdit}>save</button>
        <button data-testid={'edit-cancel-' + message.id} onClick={onCancelEdit}>cancel</button>
      </div>
    )
  }

  return (
    <div className="bubble" data-testid={'bubble-' + message.id} data-msg-id={message.id} data-status={message.status}>
      <span className="text" data-testid={'text-' + message.id}>{message.text}</span>
      <span className="status" data-testid={'status-' + message.id}>{message.status}</span>
      <span className="time" data-testid={'time-' + message.id}>{message.createdAt || ''}</span>
      {message.edited ? <span data-testid={'edited-' + message.id}>(edited)</span> : null}
      <button data-testid={'edit-' + message.id} onClick={() => onStartEdit(message.id, message.text)}>edit</button>
    </div>
  )
}
