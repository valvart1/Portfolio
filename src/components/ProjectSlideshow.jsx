import { useRef, useState } from "react";

export default function ProjectSlideshow({ project, lang }) {
  const { images, title, layout, num, year } = project;
  const [current, setCurrent] = useState(0);
  const start = useRef(null);
  const count = images.length;
  const previous = (current + count - 1) % count;
  const next = (current + 1) % count;
  const showPreviews = layout === "mobile" && count > 2;

  return (
    <div role="group" aria-label={title[lang]}
      onKeyDown={event => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        if (event.key === "ArrowLeft") setCurrent(previous);
        if (event.key === "ArrowRight") setCurrent(next);
      }}>
      <div className={`gallery ${layout}`}
        onPointerDown={event => {
          if (!event.isPrimary || event.button !== 0) return;
          event.currentTarget.setPointerCapture(event.pointerId);
          start.current = { x: event.clientX, y: event.clientY };
        }}
        onPointerCancel={() => { start.current = null; }}
        onPointerUp={event => {
          if (!event.isPrimary || !start.current) return;
          const dx = event.clientX - start.current.x;
          const dy = event.clientY - start.current.y;
          start.current = null;
          if (Math.abs(dx) > Math.max(40, Math.abs(dy))) setCurrent(dx > 0 ? previous : next);
        }}>
        {showPreviews && <img draggable={false} className="preview" src={images[previous]} alt="" loading="lazy" />}
        <img key={current} draggable={false} src={images[current]} alt={`${title[lang]} — ${current + 1}/${count}`} loading="lazy" />
        {showPreviews && <img draggable={false} className="preview" src={images[next]} alt="" loading="lazy" />}
      </div>
      <div className="gallery-controls">
        <span>{num} / {year}</span>
        <button aria-label={lang === "fi" ? "Edellinen kuva" : "Previous image"} onClick={() => setCurrent(previous)}>←</button>
        <span aria-live="polite">{current + 1} / {count}</span>
        <button aria-label={lang === "fi" ? "Seuraava kuva" : "Next image"} onClick={() => setCurrent(next)}>→</button>
      </div>
    </div>
  );
}
