# Materi – Paginated Document Editor (Case Study)

A minimal browser editor that renders content into fixed‑size pages with live pagination and page numbers, plus a tiny backend with JSON persistence.

## Requirements
- Node.js >= 18

## Quick Start
```bash
npm install
npm run dev
```
- Backend serves at `http://localhost:8787`
- Frontend serves at `http://localhost:5173`

## API
- `POST /documents` ⇒ `{ id }`
- `GET /documents/:id` ⇒ full document JSON

**Examples**
```bash
curl -X POST http://localhost:8787/documents   -H 'Content-Type: application/json'   -d '{"title":"My Doc","content":{"blocks":[{"type":"paragraph","text":"Hello world"}]}}'

curl http://localhost:8787/documents/XXXXYYYY
```

## Data Model
```ts
{
  id: string | null,
  title: string,
  text: string,
  created_at: string,
  updated_at: string,
}
```

## Pagination Strategy
- Central constants: A4‑ish content area 794×1123 px; margins 64 px; font 16 px; line height 24 px.
- Offscreen canvas `measureText` for deterministic word wrapping.
- Greedy line wrap, page break when vertical cursor exceeds content height.
- Edits re‑layout deterministically (this demo recomputes from start for simplicity; can be optimized to forward invalidation).

## Known Limitations
- Text only; no styles, lists, images.
- Basic editable surface; keyboard shortcuts limited.
- Fonts: uses system UI stack to avoid late web‑font loads.
