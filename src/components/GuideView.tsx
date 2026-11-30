import type { Guide } from '../data/guides';

/** The long-form, plain-language chapter summary. Used on chapter pages and on the all-notes page. */
export default function GuideView({ g }: { g: Guide }) {
  return (
    <div className="guide">
      <div className="guide-hero card">
        <p className="guide-idea">{g.idea}</p>
        <p className="guide-analogy"><span aria-hidden="true">💡</span> {g.analogy}</p>
      </div>

      <div className="guide-two">
        <section className="card guide-box">
          <h3>เห็นแบบนี้ในโจทย์ ให้นึกถึงบทนี้</h3>
          <ul className="guide-ticks">{g.when.map((w) => <li key={w}>{w}</li>)}</ul>
        </section>
        <section className="card guide-box">
          <h3>ขั้นตอนทำโจทย์</h3>
          <ol className="guide-steps">{g.steps.map((s) => <li key={s}>{s}</li>)}</ol>
        </section>
      </div>

      {g.table && (
        <section className="card guide-box">
          <h3>{g.table.caption}</h3>
          <div className="table-wrap">
            <table className="table guide-table">
              <thead><tr>{g.table.head.map((h) => <th key={h}>{h}</th>)}</tr></thead>
              <tbody>{g.table.rows.map((r) => <tr key={r[0]}>{r.map((c, k) => <td key={k} className={k === 0 ? '' : 'small'}>{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
        </section>
      )}

      <section className="card guide-box">
        <h3>ตัวอย่างไล่ทีละขั้น: {g.example.title}</h3>
        <ol className="guide-trace">{g.example.lines.map((l) => <li key={l}>{l}</li>)}</ol>
      </section>

      {g.template && (
        <section className="card guide-box">
          <h3>{g.template.title}</h3>
          <pre className="code">{g.template.code}</pre>
        </section>
      )}

      <section className="card guide-box">
        <h3>จุดที่มักพลาด และวิธีแก้</h3>
        <div className="guide-mistakes">
          {g.mistakes.map((m) => (
            <div key={m.wrong} className="guide-mistake">
              <div className="bad"><b>✗</b> {m.wrong}</div>
              <div className="good"><b>✓</b> {m.fix}</div>
            </div>
          ))}
        </div>
      </section>

      <div className="guide-two">
        <section className="card guide-box">
          <h3>ศัพท์ที่ต้องรู้</h3>
          <dl className="guide-terms">
            {g.terms.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}
          </dl>
        </section>
        <section className="card guide-box">
          <h3>เช็กลิสต์ก่อนส่ง / ก่อนสอบ</h3>
          <ul className="guide-check">{g.checklist.map((c) => <li key={c}>{c}</li>)}</ul>
          <p className="guide-next small"><b>เชื่อมกับบทอื่น:</b> {g.next}</p>
        </section>
      </div>
    </div>
  );
}
