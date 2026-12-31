import { useEffect, useState } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import Home from './pages/Home.jsx';
import UnitPage, { UnitsList } from './pages/Units.jsx';
import Vocabulary from './pages/Vocabulary.jsx';
import GrammarTopic, { GrammarList } from './pages/Grammar.jsx';
import WritingTopic, { WritingList } from './pages/Writing.jsx';
import Reading, { ReadingList } from './pages/Reading.jsx';
import Worksheet, { WorksheetList } from './pages/Worksheets.jsx';
import ExamPage, { ExamList } from './pages/Exams.jsx';
import Book from './pages/Book.jsx';
import NotFound from './pages/NotFound.jsx';

export const SCHOOL = 'مدرسة التابعين الشرعية "أ" لتحفيظ القرآن الكريم';
export const SUPERVISOR = 'تحت إشراف الأستاذ سعيد السكافي';
export const DEVELOPER = 'برمجة وتطوير: بدر صبرة';

const nav = [
  ['/', 'الرئيسية'], ['/units', 'الوحدات'], ['/vocabulary', 'المفردات'], ['/grammar', 'القواعد'],
  ['/reading', 'القراءة'], ['/writing', 'التعبير'], ['/worksheets', 'المراجعة'], ['/exams', 'الاختبارات'], ['/book', 'الرزمة'],
];

export default function App() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); window.scrollTo(0, 0); }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main">انتقل إلى المحتوى</a>
      <header className="topbar">
        <div className="wrap">
          <Link to="/" className="brand">
            <img src="/logo.jpg" alt="" width="52" height="52" />
            <span>{SCHOOL}</span>
          </Link>
          <button type="button" className="menu-btn" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>القائمة ☰</button>
          <nav id="nav" className={open ? 'open' : ''} aria-label="التنقل الرئيسي">
            {nav.map(([to, label]) => <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)}>{label}</NavLink>)}
          </nav>
        </div>
      </header>
      <main id="main" className="wrap">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/units" element={<UnitsList />} />
          <Route path="/units/:id" element={<UnitPage />} />
          <Route path="/units/:id/lesson/:n" element={<UnitPage />} />
          <Route path="/vocabulary" element={<Vocabulary />} />
          <Route path="/vocabulary/:id" element={<Vocabulary />} />
          <Route path="/grammar" element={<GrammarList />} />
          <Route path="/grammar/:id" element={<GrammarTopic />} />
          <Route path="/writing" element={<WritingList />} />
          <Route path="/writing/:id" element={<WritingTopic />} />
          <Route path="/reading" element={<ReadingList />} />
          <Route path="/reading/:id" element={<Reading />} />
          <Route path="/worksheets" element={<WorksheetList />} />
          <Route path="/worksheets/:id" element={<Worksheet />} />
          <Route path="/exams" element={<ExamList />} />
          <Route path="/exams/:key" element={<ExamPage />} />
          <Route path="/book" element={<Book />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer>
        <div className="wrap">
          <p>{SCHOOL}</p>
          <p className="credits"><span>{SUPERVISOR}</span><span>{DEVELOPER}</span></p>
          <p>المحتوى من رزمة اللغة الإنجليزية للفصل الثاني. المعاني والشروح والإجابات النموذجية من إعداد الموقع وتحتاج إلى مراجعة المعلم.</p>
        </div>
      </footer>
    </>
  );
}
