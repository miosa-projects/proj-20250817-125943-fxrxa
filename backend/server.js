const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

// Serve built frontend assets
const distDir = path.resolve(__dirname, '../frontend/dist');
app.use(express.static(distDir));

// Simple API example
app.get('/api/healthz', (_req, res) => {
  res.json({ ok: true, time: new Date().toISOString() });
});

// SPA fallback: send index.html for non-API routes
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) return res.status(404).json({ error: 'Not found' });
  res.sendFile(path.join(distDir, 'index.html'));
});

app.listen(port, () => console.log('Server listening on port', port));
