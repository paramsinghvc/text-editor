import { PAGE, CONTENT_WIDTH, CONTENT_HEIGHT } from '../constants/page';
import type { Page as P } from '../layout/paginate';

export default function Page({
  page,
  index,
  total,
}: {
  page: P;
  index: number;
  total: number;
}) {
  return (
    <div
      className="page"
      style={{ width: PAGE.width, height: PAGE.height, padding: 0 }}
    >
      <div
        className="content-area"
        style={{
          width: CONTENT_WIDTH,
          height: CONTENT_HEIGHT,
          paddingTop: PAGE.margin.top,
          paddingLeft: PAGE.margin.left,
          paddingRight: PAGE.margin.right,
          paddingBottom: PAGE.margin.bottom,
        }}
      >
        <div className="content" contentEditable={false}>
          {page.lines.map((ln, i) => (
            <div
              key={i}
              style={{
                position: 'relative',
                height: ln.h,
                lineHeight: `${ln.h}px`,
              }}
            >
              {ln.text}
            </div>
          ))}
        </div>
      </div>
      <div className="page-number">
        Page {index + 1} of {total}
      </div>
    </div>
  );
}
