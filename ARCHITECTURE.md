# ARCHITECTURE

## Editor State Model
- **Source of truth**: `text: string`.
- The layout tree (pages → lines) is **derived** at render time and not persisted, ensuring save/load fidelity.

## Pagination Algorithm
1. **Tokenize** paragraph text into words and whitespace (`/\S+|\s+/g`).
2. **MeasureTextWidth** with offscreen canvas using centralized font settings.
3. **Greedy line fill** until `width > CONTENT_WIDTH`, then wrap before the last token.
4. **Advance vertical cursor** by line height; when exceeding `CONTENT_HEIGHT`, start a new page.

> Determinism: constants reside in `constants/page.ts` (page size, margins, font size/line height). Using system font stack avoids font‑loading races.

## Persistence Flow
- Frontend calls `POST /documents` to create/update (ID returned). `GET /documents/:id` retrieves exact JSON.
- Backend stores documents in a JSON file (`backend/db/documents.json`).

## Separation of Concerns
- **Editor state** (`state/editorStore.ts`) ↔ **Pagination/measurement** (`layout/*`) ↔ **Rendering** (`components/*`) ↔ **Persistence** (`backend`).

## Reflow Boundedness
- Demo recomputes entire layout on change for clarity.

## Next Steps
- Hyphenation, styles, headers/footers, page master, footnotes.
- Partial reflow, virtualized rendering for long docs.
- Unit tests for tokenization and wrapping.
