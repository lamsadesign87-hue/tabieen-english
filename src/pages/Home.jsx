import { Link } from 'react-router-dom';
import Install from '../components/Install.jsx';
import { units } from '../data/index.js';
import { SCHOOL, SUPERVISOR, DEVELOPER } from '../App.jsx';

const sections = [
  ['/units', 'الوحدات والدروس', 'خمس وحدات من 6 إلى 10 بترتيب الرزمة'],
  ['/vocabulary', 'المفردات', 'المعاني والنطق وبطاقات المراجعة'],
  ['/grammar', 'القواعد', 'تركيب وشرح وأمثلة مترجمة وتدريبات'],
  ['/writing', 'التعبير والكتابة', 'موضوعات الرزمة ونماذجها واختباراتها'],
  ['/reading', 'نصوص القراءة', 'النصوص مع الترجمة والتدريبات'],
  ['/worksheets', 'أوراق المراجعة', 'كل أوراق العمل بتصحيح فوري'],
  ['/exams', 'الاختبارات', 'اختبارات الوحدات والنماذج والاختبار النهائي'],
  ['/book', 'الرزمة كاملة', 'تصفّح الصفحات الأصلية الـ41'],
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <img src="/logo.jpg" alt={`شعار ${SCHOOL}`} width="220" height="220" />
        <div>
          <h1>{SCHOOL}</h1>
          <p className="lead">اللغة الإنجليزية – الصف العاشر – الفصل الدراسي الثاني</p>
          <p className="en motto" dir="ltr">English for Palestine 10</p>
          <p className="credits"><span>{SUPERVISOR}</span><span>{DEVELOPER}</span></p>
          <div className="actions">
            <Link className="btn big" to="/units/6">ابدأ من الوحدة السادسة</Link>
            <Link className="btn big ghost" to="/exams/final">الاختبار النهائي</Link>
          </div>
        </div>
      </section>
      <Install />
      <h2>الوحدات</h2>
      <div className="grid">
        {units.map((u) => (
          <Link key={u.id} to={`/units/${u.id}`} className="card tile unit-tile" style={{ '--accent': u.color }}>
            <span className="unit-no">{u.id}</span>
            <b className="en" dir="ltr">{u.title}</b>
            <span>{u.titleAr}</span>
          </Link>
        ))}
      </div>
      <h2>أقسام الموقع</h2>
      <div className="grid">
        {sections.map(([to, title, text]) => (
          <Link key={to} to={to} className="card tile"><b>{title}</b><span>{text}</span></Link>
        ))}
      </div>
    </>
  );
}
