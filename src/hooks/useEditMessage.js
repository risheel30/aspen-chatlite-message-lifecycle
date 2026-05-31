import { useCallback, useRef, useState } from 'react'
import { editMessage } from '../api/chatClient'

export function useEditMessage(dispatch) {
  const [editingId, setEditingId] = useState(null)
  const [draftText, setDraftText] = useState('')
  const originalRef = useRef('')

  const startEdit = useCallback((id, currentText) => {
    setEditingId(id)
    setDraftText(currentText)
    originalRef.current = currentText
  }, [])

  const changeEdit = useCallback((text) => {
    setDraftText(text)
  }, [])

  const saveEdit = useCallback(async () => {
    const id = editingId
    dispatch({ type: 'EDIT_OPTIMISTIC', id, text: draftText })
    const res = await editMessage(id, originalRef.current)
    if (res.ok) {
      dispatch({ type: 'EDIT_OK', id })
    }
    setEditingId(null)
  }, [editingId, draftText, dispatch])

  const cancelEdit = useCallback(() => {
    setEditingId(null)
  }, [])

  return { editingId, draftText, startEdit, changeEdit, saveEdit, cancelEdit }
}
