import { useEffect, useMemo, useRef } from 'react';
import Toolbar from './components/Toolbar';
import { useEditorStore } from './state/editorStore';
import { paginate } from './layout/paginate';
import Page from './components/Page';
import { CONTENT_WIDTH } from './constants/page';

export default function App() {
  const editableRef = useRef<HTMLDivElement | null>(null);

  const text = useEditorStore((s) => s.text);
  const setText = useEditorStore((s) => s.setText);

  const pages = useMemo(() => paginate(text), [text]);

  useEffect(() => {
    const el = editableRef.current!;
    if (!el) return;

    const onInput = () => {
      setText(el.innerText ?? '');
    };

    el.addEventListener('input', onInput);
    return () => el.removeEventListener('input', onInput);
  }, [setText]);

  useEffect(() => {
    const el = editableRef.current!;
    if (!el) return;

    const current = el.innerText ?? '';
    if (current !== text) {
      el.innerText = text;
    }
  }, [text]);

  return (
    <div className="app">
      <Toolbar />
      <div className="canvas">
        <div className="pages">
          {/* Editable surface mirrors the persisted blocks. */}
          <div style={{ width: CONTENT_WIDTH, maxWidth: CONTENT_WIDTH }}>
            <div
              ref={editableRef}
              contentEditable
              suppressContentEditableWarning
              data-placeholder="Type here..."
              className="editable-area"
              style={{
                width: CONTENT_WIDTH,
              }}
            />
          </div>
          <div className="pages-container">
            {pages.map((p, i) => (
              <Page key={i} page={p} index={i} total={pages.length} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
