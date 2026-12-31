// تسجيل العمل دون إنترنت والتقاط حدث التثبيت مبكرًا (قبل تشغيل React)
export const install = { event: null, listeners: new Set() };
const emit = () => install.listeners.forEach((f) => f());

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  install.event = e;
  emit();
});
window.addEventListener('appinstalled', () => { install.event = null; emit(); });

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}
