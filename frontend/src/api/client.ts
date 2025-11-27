const BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8787';

export type DocumentDTO = {
  id: string | null;
  title: string;
  text: string;
  created_at: string;
  updated_at: string;
};

export async function saveDocument(partial: Partial<DocumentDTO>) {
  const res = await fetch(`${BASE}/documents`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(partial),
  });
  if (!res.ok) throw new Error('Save failed');
  return res.json(); // { id }
}

export async function loadDocument(id: string): Promise<DocumentDTO> {
  const res = await fetch(`${BASE}/documents/${id}`);
  if (!res.ok) throw new Error('Load failed');
  return res.json();
}
