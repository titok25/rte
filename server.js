/**
 * server.js — Servidor Express para o site Gelatina Mounjaro
 * Serve os arquivos estáticos e expõe a rota /api/create-pix
 */

const express = require('express');
const path    = require('path');

const app  = express();
const PORT = process.env.PORT || 3000;

// ── Middleware ──────────────────────────────────────────────────────────────
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

// CORS permissivo (ajuste conforme necessidade em produção)
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.sendStatus(200);
  next();
});

// ── Rota da API de pagamento PIX ────────────────────────────────────────────
const createPixHandler = require('./api/create-pix');
app.all('/api/create-pix', createPixHandler);

// ── Arquivos estáticos (ANTES do fallback SPA) ──────────────────────────────
// Servir assets com MIME types corretos
app.use('/assets', express.static(path.join(__dirname, 'assets'), {
  setHeaders: (res, filePath) => {
    if (filePath.endsWith('.js'))  res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
    if (filePath.endsWith('.css')) res.setHeader('Content-Type', 'text/css; charset=utf-8');
    if (filePath.endsWith('.png')) res.setHeader('Content-Type', 'image/png');
    if (filePath.endsWith('.jpg')) res.setHeader('Content-Type', 'image/jpeg');
    if (filePath.endsWith('.jpeg')) res.setHeader('Content-Type', 'image/jpeg');
  }
}));

// Servir scripts
app.use('/scripts', express.static(path.join(__dirname, 'scripts'), {
  setHeaders: (res, filePath) => {
    if (filePath.endsWith('.js')) res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
  }
}));

// Servir arquivos root (~flock.js, etc)
app.get('/~flock.js', (req, res) => {
  res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
  res.sendFile(path.join(__dirname, '~flock.js'));
});

// ── Rota principal — serve o index.html ────────────────────────────────────
app.get('/', (req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Fallback para SPA (DEPOIS de todas as rotas estáticas)
app.get('*', (req, res) => {
  // Não servir HTML para requisições de arquivos estáticos não encontrados
  if (req.url.includes('.')) {
    return res.status(404).send('Not Found');
  }
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.sendFile(path.join(__dirname, 'index.html'));
});

// ── Iniciar servidor ────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`✅ Servidor rodando em http://localhost:${PORT}`);
  console.log(`   API PIX disponível em http://localhost:${PORT}/api/create-pix`);
  console.log(`   Assets: http://localhost:${PORT}/assets/`);
});
