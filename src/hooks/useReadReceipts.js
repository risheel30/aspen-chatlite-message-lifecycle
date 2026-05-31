import { useEffect } from 'react'
import { markRead } from '../api/chatClient'

export function useReadReceipts(convId, dispatch) {
  useEffect(() => {
    markRead(convId)
  }, [])
}
