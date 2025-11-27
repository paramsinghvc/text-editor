import { useState } from 'react';
import { saveDocument, loadDocument } from '../api/client';
import { useEditorStore } from '../state/editorStore';

export default function Toolbar() {
  const { title, text, setText, setTitle } = useEditorStore();
  const [loadId, setLoadId] = useState('');
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [status, setStatus] = useState<string>('');

  const onSave = async () => {
    try {
      const { id } = await saveDocument({
        id: currentId,
        title,
        text,
      });
      setCurrentId(id);
      setStatus(`Saved. ID: ${id}`);
    } catch (e) {
      setStatus('Save failed');
    }
  };

  const onLoad = async () => {
    try {
      const doc = await loadDocument(loadId.trim());
      setCurrentId(doc.id);
      setTitle(doc.title);
      setText(doc.text);
      setStatus(`Loaded ID: ${doc.id}`);
    } catch (e) {
      setStatus('Load failed');
    }
  };

  return (
    <div className="toolbar">
      <strong>Materi – Paginated Editor</strong>
      <span className="sep" />
      <label>Title:&nbsp;</label>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Document title"
      />
      <button onClick={onSave}>Save</button>
      <span style={{ color: '#9aa4b2' }}>{status}</span>
      <span className="sep" />
      <input
        type="text"
        value={loadId}
        onChange={(e) => setLoadId(e.target.value)}
        placeholder="Load by ID"
      />
      <button onClick={onLoad}>Load</button>
    </div>
  );
}
