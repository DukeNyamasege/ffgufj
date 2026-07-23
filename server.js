const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 8080;

app.use(cors());

// Proxy /api requests to the backend
app.use(
  '/api',
  createProxyMiddleware({
    target: 'https://tzxlogics.onrender.com',
    changeOrigin: true,
    secure: false,
  })
);

// Serve static frontend files
app.use(express.static(path.join(__dirname, '.')));

// SPA routing - send all other requests to index.html
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('Proxying /api to https://tzxlogics.onrender.com');
});
