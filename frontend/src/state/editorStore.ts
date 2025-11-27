import { create } from 'zustand';

export type Paragraph = { type: 'paragraph'; text: string };
export type DocContent = { blocks: Paragraph[] };

export type DocumentDTO = {
  id: string | null;
  title: string;
  content: DocContent;
  created_at: string;
  updated_at: string;
};

interface EditorState {
  title: string;
  setTitle: (t: string) => void;
  text: string;
  setText: (text: string) => void;
}

export const useEditorStore = create<EditorState>((set, get) => ({
  title: 'Untitled',
  setTitle: (t) => set({ title: t }),
  text: '',
  setText: (text) => set({ text }),
}));
