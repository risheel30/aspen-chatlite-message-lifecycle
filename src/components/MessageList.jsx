import { MessageBubble } from './MessageBubble'

export function MessageList({ messages, editState, onStartEdit, onChangeEdit, onSaveEdit, onCancelEdit }) {
  return (
    <div className="message-list" data-testid="message-list">
      {messages.map((m) => (
        <MessageBubble
          key={m.id}
          message={m}
          isEditing={editState.editingId === m.id}
          draftText={editState.draftText}
          onStartEdit={onStartEdit}
          onChangeEdit={onChangeEdit}
          onSaveEdit={onSaveEdit}
          onCancelEdit={onCancelEdit}
        />
      ))}
    </div>
  )
}
