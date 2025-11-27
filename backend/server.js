import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { nanoid } from 'nanoid';
import { emptyDocument } from './schema.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));

const PORT = process.env.PORT || 8787;
const DATA_PATH =
  process.env.DATA_PATH || path.join(__dirname, 'db', 'documents.json');

// Ensure data file exists
fs.mkdirSync(path.dirname(DATA_PATH), { recursive: true });
if (!fs.existsSync(DATA_PATH)) {
  fs.writeFileSync(
    DATA_PATH,
    JSON.stringify({ documents: {} }, null, 2),
    'utf-8'
  );
}

const loadDB = () => JSON.parse(fs.readFileSync(DATA_PATH, 'utf-8'));
const saveDB = (db) =>
  fs.writeFileSync(DATA_PATH, JSON.stringify(db, null, 2), 'utf-8');

app.get('/health', (_, res) => res.json({ ok: true }));

// POST /documents => { id } and stores full doc
app.post('/documents', (req, res) => {
  const { id, title, text } = req.body || {};
  const now = new Date().toISOString();
  const db = loadDB();

  const docId = id || nanoid(8);
  const existing = db.documents[docId];
  const base = existing || emptyDocument({ id: docId, created_at: now });

  const saved = {
    ...base,
    title: title ?? base.title,
    text: text ?? base.text,
    updated_at: now,
  };

  db.documents[docId] = saved;
  saveDB(db);

  res.json({ id: docId });
});

// GET /documents/:id => full document
app.get('/documents/:id', (req, res) => {
  const db = loadDB();
  const doc = db.documents[req.params.id];
  if (!doc) return res.status(404).json({ error: 'Not found' });
  res.json(doc);
});

app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
  console.log(`Data file at ${DATA_PATH}`);
});
