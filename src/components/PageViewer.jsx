import { useState } from 'react';

export const pageSrc = (n) => `/pages/${String(n).padStart(2, '0')}.webp`;

export default function PageViewer({ pages, label = 'صفحات الرزمة الأصلية', open: initial = false }) {
  const [open, setOpen] = useState(initial);
  return (
    <div className="viewer">
      <button type="button" className="btn ghost" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? 'إخفاء' : 'عرض'} {label}
      </button>
      {open && (
        <div className="sheets">
          {pages.map((n) => (
            <figure key={n}>
              <img src={pageSrc(n)} alt={`صفحة ${n} من ملف الرزمة`} loading="lazy" width="1000" height="1414" />
              <figcaption>صفحة {n} من 41 — <a href={pageSrc(n)} target="_blank" rel="noreferrer">تكبير</a></figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}
