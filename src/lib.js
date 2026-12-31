// منطق التصحيح وحفظ النتائج (بدون أي خادم)
export function normalize(s) {
  return String(s ?? '')
    .toLowerCase()
    .replace(/[‘’`´]/g, "'")
    .replace(/\bcan't\b/g, 'cannot')
    .replace(/\bwon't\b/g, 'will not')
    .replace(/n't\b/g, ' not')
    .replace(/\bcan not\b/g, 'cannot')
    .replace(/[.,!?;:"“”()…–—]/g, ' ')
    .replace(/'/g, '')
    .replace(/\s*\/\s*/g, '/')
    .replace(/\s+/g, ' ')
    .trim();
}

export const blankOk = (value, accepted) => accepted.split('|').some((x) => normalize(x) === normalize(value));

// يعيد true / false، أو null إذا لم يُجب الطالب (أو كان السؤال المفتوح دون تقييم)
export function grade(item, ans) {
  if (item.type === 'mc' || item.type === 'tf') return ans === undefined ? null : ans === item.a;
  if (item.type === 'fb') {
    if (!ans || !ans.some((v) => v && v.trim())) return null;
    return item.a.every((acc, i) => blankOk(ans[i] || '', acc));
  }
  if (item.type === 'order') {
    if (!ans?.length) return null;
    const built = normalize(ans.map((i) => item.tokens[i]).join(' '));
    return [item.tokens.join(' '), ...item.alts].some((x) => normalize(x) === built);
  }
  if (item.type === 'rw') {
    if (ans?.self !== undefined) return ans.self;
    if (!ans?.text?.trim()) return null;
    return item.a.some((x) => normalize(x) === normalize(ans.text));
  }
  return ans?.self === undefined ? null : ans.self;
}

export function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
export function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* التخزين غير متاح: يستمر الموقع بدون حفظ */
  }
}

export function speak(text) {
  const u = new SpeechSynthesisUtterance(text.replace(/\(ly\)|\(teen\)/g, ''));
  u.lang = 'en-GB';
  u.rate = 0.85;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}
export const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;
