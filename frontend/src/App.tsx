import { useEffect, useMemo, useRef } from 'react';
import Toolbar from './components/Toolbar';
import { useEditorStore } from './state/editorStore';
import { paginate } from './layout/paginate';
import Page from './components/Page';
import { CONTENT_WIDTH } from './constants/page';
import { useAutoResizeTextarea } from './hooks/useAutoResizeTextarea';

export default function App() {
  const text = useEditorStore((s) => s.text);
  const setText = useEditorStore((s) => s.setText);

  const pages = useMemo(() => paginate(text), [text]);

  const textareaRef = useAutoResizeTextarea(text);

  return (
    <div className="app">
      <Toolbar />
      <div className="canvas">
        <div className="pages">
          <div style={{ width: CONTENT_WIDTH, maxWidth: CONTENT_WIDTH }}>
            <textarea
              ref={textareaRef}
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type here..."
              className="editable-area"
              style={{ width: CONTENT_WIDTH }}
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
