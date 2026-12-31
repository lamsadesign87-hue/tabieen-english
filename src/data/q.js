// أدوات مختصرة لكتابة الأسئلة.
// mc: اختيار من متعدد | tf: صح/خطأ | fb: ملء فراغ (كل ___ له إجابة، والبدائل تفصلها |)
// rw: إعادة صياغة (تصحيح آلي مع إمكانية اعتماد الطالب لإجابته) | op: سؤال مفتوح (تقييم ذاتي)
export const mc = (q, options, a, note) => ({ type: 'mc', q, options, a, note });
export const tf = (q, a, note) => ({ type: 'tf', q, a, note });
export const fb = (q, a, note) => ({ type: 'fb', q, a: Array.isArray(a) ? a : [a], note });
export const rw = (q, a, note) => ({ type: 'rw', q, a: Array.isArray(a) ? a : [a], note });
export const op = (q, model, note) => ({ type: 'op', q, model, note });

// g: مجموعة تدريب. page = رقم صفحة ملف الرزمة (1–41)
export const g = (id, page, title, ar, items, extra = {}) => ({ id, page, title, ar, items, ...extra });

// od: ترتيب كلمات أو جمل. tokens بالترتيب الصحيح، alts صيغ أخرى مقبولة
export const od = (q, tokens, alts = []) => ({ type: 'order', q, tokens: Array.isArray(tokens) ? tokens : tokens.split(' '), alts });
