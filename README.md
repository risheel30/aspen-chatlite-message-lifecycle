# chatlite

A small React chat screen for a single conversation. Messages send with an optimistic bubble, can be edited inline, and a read receipt clears the unread badge. The composer holds a draft and sends on Enter.

## Develop

```
npm ci
npx jest
```

The backend is mocked with MSW. The server instance is exported from `src/server/testServer.js`. The store is reset between tests via `store.resetTo()` from `src/server/store.js`.
