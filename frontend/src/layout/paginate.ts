import { CONTENT_HEIGHT, CONTENT_WIDTH, PAGE } from '../constants/page';
import type { Paragraph } from '../state/editorStore';
import { measureTextWidth } from './measure';

export type Line = {
  text: string;
  x: number;
  y: number;
  w: number;
  h: number;
};
export type Page = { lines: Line[] };

function tokenize(text: string): string[] {
  // Split into words and spaces/newlines, preserving whitespace tokens
  return text.match(/\S+|\s+/g) || [''];
}

function layoutParagraph(text: string, cursorY: number, pages: Page[]): number {
  console.log(text);
  const tokens = tokenize(text);
  const lineHeight = PAGE.font.lineHeight;

  const pushLine = (s: string) => {
    if (!pages.length) pages.push({ lines: [] });
    // push to the last page
    const current = pages[pages.length - 1];
    current.lines.push({
      text: s,
      x: PAGE.margin.left,
      y: PAGE.margin.top + cursorY,
      w: CONTENT_WIDTH,
      h: lineHeight,
    });
    cursorY += lineHeight; // increment the cursorY position by lineHeight
  };

  const pageBreakIfNeeded = () => {
    if (cursorY > CONTENT_HEIGHT) {
      // if pushed past the bottom of the current page
      pages.push({ lines: [] });
      cursorY = 0; // reset cursor position
    }
  };

  // Handle empty paragraphs - should render as a blank line
  if (text === '') {
    pushLine('');
    pageBreakIfNeeded();
    return cursorY; // return the updated vertical cursor position so the next paragraph starts below it
  }

  let lineText = '';

  // Eg: tokens: ['Lorem', ' ', 'ipsum', ' ', 'dolor'] or ['a', '\n', 'b', '\n', 'cdef', '\n']
  for (let i = 0; i < tokens.length; i++) {
    const next = lineText + tokens[i];
    const width = measureTextWidth(next);
    if (width <= CONTENT_WIDTH || lineText === '') {
      lineText = next;
    } else {
      // wrap before this token
      pushLine(lineText);
      pageBreakIfNeeded();
      lineText = tokens[i];
    }

    // Handle explicit newlines in tokens
    if (tokens[i].includes('\n')) {
      const parts = next.split(/\n/);

      for (let p = 0; p < parts.length - 1; p++) {
        const part = parts[p];
        pushLine(part);
        pageBreakIfNeeded();
      }
      lineText = parts[parts.length - 1];
    }
  }

  if (lineText !== '') {
    pushLine(lineText);
    pageBreakIfNeeded();
  }

  return cursorY;
}

export function paginate(text: string): Page[] {
  let pages: Page[] = [{ lines: [] }];
  let cursorY = 0;

  const _cursorY = layoutParagraph(text, cursorY, pages);
  cursorY = _cursorY;

  // Remove trailing empty page
  if (pages.length > 1 && pages[pages.length - 1].lines.length === 0) {
    pages.pop();
  }
  return pages;
}
