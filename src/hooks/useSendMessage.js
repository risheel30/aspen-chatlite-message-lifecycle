import { useCallback } from 'react'
import { sendMessage } from '../api/chatClient'

let tempCounter = 0

export function useSendMessage(dispatch) {
  return useCallback((text) => {
    tempCounter += 1
    const tempId = 'temp-' + tempCounter
    dispatch({ type: 'SEND_OPTIMISTIC', tempId, text })
    sendMessage(text).then((res) => {
      dispatch({ type: 'SEND_OK', tempId })
    })
  }, [dispatch])
}
