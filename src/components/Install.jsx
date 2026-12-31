import { useEffect, useState } from 'react';
import { install } from '../pwa.js';

export default function Install() {
  const [, refresh] = useState(0);
  const [help, setHelp] = useState(false);
  const [ready, setReady] = useState(false);
  const [online, setOnline] = useState(navigator.onLine);
  useEffect(() => {
    const f = () => refresh((n) => n + 1);
    const net = () => setOnline(navigator.onLine);
    install.listeners.add(f);
    window.addEventListener('online', net);
    window.addEventListener('offline', net);
    if (import.meta.env.PROD && 'serviceWorker' in navigator) navigator.serviceWorker.ready.then(() => setReady(true));
    return () => { install.listeners.delete(f); window.removeEventListener('online', net); window.removeEventListener('offline', net); };
  }, []);
  const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;

  const onClick = async () => {
    if (!install.event) { setHelp(!help); return; }
    install.event.prompt();
    await install.event.userChoice;
    install.event = null;
    refresh((n) => n + 1);
  };

  return (
    <section className="card install">
      {ready && <p className="ok-line">✓ حُفظ الموقع على هذا الجهاز، ويعمل الآن دون إنترنت.</p>}
      {!online && <p className="notice">أنت الآن دون اتصال.</p>}
      {!standalone && (
        <>
          <button type="button" className="btn" onClick={onClick}>ثبّت الموقع على الشاشة الرئيسية أو سطح المكتب</button>
          {help && (
            <ul>
              <li><b>آيفون وآيباد (Safari):</b> زر المشاركة ← «إضافة إلى الشاشة الرئيسية».</li>
              <li><b>أندرويد (Chrome):</b> القائمة ⋮ ← «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».</li>
              <li><b>الحاسوب (Chrome أو Edge):</b> أيقونة التثبيت في شريط العنوان، أو القائمة ← «تثبيت».</li>
            </ul>
          )}
        </>
      )}
    </section>
  );
}
