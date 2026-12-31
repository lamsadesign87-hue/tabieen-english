import { useState } from 'react';
import { shuffle } from '../data/index.js';

// ترتيب بالضغط (يعمل باللمس والفأرة ولوحة المفاتيح). answer = فهارس العناصر المختارة بالترتيب
export default function Order({ item, answer, setAnswer, checked }) {
  const [mixed] = useState(() => {
    const ids = item.tokens.map((_, i) => i);
    let out = shuffle(ids);
    if (out.every((v, i) => v === i)) out = [...ids].reverse();
    return out;
  });
  const picked = answer || [];
  const long = item.tokens.some((t) => t.length > 30);
  return (
    <div className={long ? 'order long' : 'order'} dir="ltr" lang="en">
      <div className="order-line" aria-label="إجابتك">
        {picked.length === 0 && <span className="muted" dir="rtl">اضغط العناصر بالترتيب الصحيح</span>}
        {picked.map((i) => (
          <button type="button" key={i} className="token" disabled={checked} onClick={() => setAnswer(picked.filter((x) => x !== i))}>{item.tokens[i]}</button>
        ))}
      </div>
      <div className="order-bank">
        {mixed.filter((i) => !picked.includes(i)).map((i) => (
          <button type="button" key={i} className="token" disabled={checked} onClick={() => setAnswer([...picked, i])}>{item.tokens[i]}</button>
        ))}
      </div>
    </div>
  );
}
