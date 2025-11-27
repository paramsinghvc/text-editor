export const PAGE = {
  width: 794, // px, content area per brief
  height: 1123, // px, content area per brief
  margin: { top: 64, right: 64, bottom: 64, left: 64 },
  font: {
    family: 'system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, sans-serif',
    size: 16,
    lineHeight: 24,
  },
};

export const PAGE_TOTAL_WIDTH = PAGE.width;
export const PAGE_TOTAL_HEIGHT = PAGE.height;
export const CONTENT_WIDTH = PAGE.width - PAGE.margin.left - PAGE.margin.right;
export const CONTENT_HEIGHT = PAGE.height - PAGE.margin.top - PAGE.margin.bottom;
