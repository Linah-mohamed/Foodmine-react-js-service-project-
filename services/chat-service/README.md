# Chat Service

Simple Express service exposing POST `/api/chat`.

Run:

Windows PowerShell:

```powershell
cd "services/chat-service"
npm install
npm start
```

Request example (frontend):

```js
fetch('http://localhost:4000/api/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ message: 'hi' })
}).then(r => r.json()).then(console.log)
```

To integrate with a real LLM (OpenAI), replace the placeholder logic in `src/routes/chat.js` with an API call and inject API key via `process.env.OPENAI_API_KEY`.