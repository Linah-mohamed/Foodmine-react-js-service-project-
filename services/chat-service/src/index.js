const express = require('express');
const cors = require('cors');
require('dotenv').config();

const chatRouter = require('./routes/chat');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/chat', chatRouter);

const port = process.env.PORT || 4000;
app.listen(port, '0.0.0.0', () => {
  console.log(`chat-service listening on http://0.0.0.0:${port}`);
});