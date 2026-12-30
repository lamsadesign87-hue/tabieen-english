import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="card">
      <h1>الصفحة غير موجودة</h1>
      <Link className="btn" to="/">العودة إلى الرئيسية</Link>
    </section>
  );
}
