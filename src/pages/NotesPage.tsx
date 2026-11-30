import { Link, useSearchParams } from 'react-router-dom';
import { chapters } from '../data/chapters';
import { GUIDES } from '../data/guides';
import GuideView from '../components/GuideView';

/** All chapter summaries on one page, one chapter at a time, for quick review before an exam. */
export default function NotesPage() {
  const [params, setParams] = useSearchParams();
  const list = chapters.filter((c) => GUIDES[c.slug]);
  const cur = list.find((c) => c.slug === params.get('ch')) ?? list[0];
  const g = GUIDES[cur.slug]!;
  const i = list.indexOf(cur);
  const go = (slug: string) => { setParams({ ch: slug }); window.scrollTo(0, 0); };

  return (
    <>
      <header className="ch-head">
        <h1>สรุปเนื้อหา</h1>
        <p>สรุปทุกบทแบบเข้าใจง่าย: ภาพรวม สัญญาณในโจทย์ ขั้นตอนทำ ตารางเทียบ ตัวอย่างไล่มือ โค้ดแม่แบบ จุดที่มักพลาด และเช็กลิสต์ก่อนสอบ</p>
      </header>
      <nav className="notes-tabs" aria-label="เลือกบท">
        {list.map((c) => (
          <button key={c.slug} className={c.slug === cur.slug ? 'on' : ''} aria-current={c.slug === cur.slug ? 'true' : undefined} onClick={() => go(c.slug)}>
            <span className="mono">{c.num}</span> {c.title}
          </button>
        ))}
      </nav>
      <div className="notes-title">
        <h2><span className="ch-num">{cur.num}</span> {cur.title} <span className="muted small">{cur.thaiTitle}</span></h2>
        <div className="review-row">
          <Link className="btn small" to={`/ch/${cur.slug}`}>ไปบทเรียนเต็ม →</Link>
          <button className="btn small ghost" onClick={() => window.print()}>พิมพ์ / บันทึก PDF</button>
        </div>
      </div>
      <GuideView g={g} />
      <nav className="ch-pager" aria-label="บทก่อนหน้าและถัดไป">
        {i > 0 ? <button className="link" onClick={() => go(list[i - 1].slug)}>← {list[i - 1].title}</button> : <span />}
        {i < list.length - 1 ? <button className="link next" onClick={() => go(list[i + 1].slug)}>{list[i + 1].title} →</button> : <span />}
      </nav>
    </>
  );
}
