const path = require('path');
const fs = require('fs');
const crypto = require('crypto');
const express = require('express');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const PUBLIC = path.join(__dirname, 'public');
const LIBS = path.join(__dirname, 'libs');
const UPLOADS = path.join(__dirname, 'uploads');

app.use(express.json({ limit: '10mb' }));
app.use(express.static(PUBLIC));
app.use('/libs', express.static(LIBS));
app.use('/uploads', express.static(UPLOADS));
app.use('/libs/chart.js', express.static(path.join(__dirname, 'node_modules', 'chart.js', 'dist')));

app.get('/', (req, res) => {
  res.sendFile(path.join(PUBLIC, 'index.html'));
});

/* Avatar: recebe base64 (data URL), salva em uploads/avatars/<hash>.jpg, devolve URL */
app.post('/api/avatar', (req, res) => {
  const { image, email } = req.body;
  if (!image || typeof image !== 'string' || !image.startsWith('data:image/')) {
    return res.status(400).json({ error: 'Imagem inválida' });
  }
  const match = image.match(/^data:image\/(\w+);base64,(.+)$/);
  if (!match) return res.status(400).json({ error: 'Formato de imagem inválido' });
  const ext = match[1] === 'jpeg' || match[1] === 'jpg' ? 'jpg' : match[1];
  const base64 = match[2];
  const dir = path.join(UPLOADS, 'avatars');
  try {
    fs.mkdirSync(dir, { recursive: true });
  } catch (e) {
    return res.status(500).json({ error: 'Erro ao criar pasta de uploads' });
  }
  const hash = crypto.createHash('md5').update(email || 'user').digest('hex');
  const filename = hash + '.' + (ext === 'png' ? 'png' : 'jpg');
  const filepath = path.join(dir, filename);
  try {
    fs.writeFileSync(filepath, Buffer.from(base64, 'base64'));
  } catch (e) {
    return res.status(500).json({ error: 'Erro ao salvar arquivo' });
  }
  const url = '/uploads/avatars/' + filename;
  res.json({ url });
});

app.listen(PORT, () => {
  console.log(`Ghost UI rodando em http://localhost:${PORT}`);
});
