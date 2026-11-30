import { Link } from 'react-router-dom';
import type { CSSProperties } from 'react';
import { chapters } from '../data/chapters';
import { catalog } from '../data/catalog';
import { summary } from '../store/stats';
import { rankName, XP_PER_LEVEL } from '../store/stats';
import WeekStrip from '../components/WeekStrip';
import { getStatus, useProgressVersion } from '../store/progress';
import ExamCountdown from '../components/ExamCountdown';
import XpBar from '../components/XpBar';

export default function Home() {
  useProgressVersion();
  const { solved, tried, total, lcDone, lcTotal, xp, level, into, streak, week } = summary();
  const next = chapters.find((c) => c.ready && catalog.some((p) => p.chapter === c.slug && getStatus(p.code) !== 'solved')) ?? chapters[0];
  const todo = total - solved - tried;
  const pct = (n: number) => `${total ? (n / total) * 100 : 0}%`;

  return (
    <>
      <section className="hero">
        <div className="hero-kicker"><span className="dot-live" aria-hidden="true" />algorithms · visualized · judged in your browser</div>
        <h1>Algo Lab</h1>
        <p>สรุปแนวคิดทีละบท กดดูอัลกอริทึมทำงานทีละขั้น แล้วเขียน C++ ส่งตรวจได้ในหน้าเว็บ</p>

        <div className="hero-board">
          <div className="hero-exams">
            <ExamCountdown id="grader" />
            <ExamCountdown id="paper" />
          </div>
          <div className="card hero-progress">
            <div className="hp-top">
              <div className="hp-solved"><b>{solved}</b><span>/ {total}</span><em>solved</em></div>
              <div className="hp-level">
                <span className="lv-badge">LV {level}</span>
                <span className="lv-rank">{rankName(level)}</span>
              </div>
            </div>

            <div className="hp-block">
              <div className="hp-label"><span>โจทย์</span><span>{Math.round(total ? (solved / total) * 100 : 0)}%</span></div>
              <div className="solve-bar" role="img" aria-label={`ผ่าน ${solved} ลองแล้ว ${tried} ยังไม่ทำ ${todo} จาก ${total} ข้อ`}>
                <i className="s-ok" style={{ width: pct(solved) }} />
                <i className="s-try" style={{ width: pct(tried) }} />
              </div>
              <div className="solve-legend">
                <span><i className="s-ok" />ผ่าน {solved}</span>
                <span><i className="s-try" />ลองแล้ว {tried}</span>
                <span><i />ยังไม่ทำ {todo}</span>
              </div>
            </div>

            <div className="hp-block">
              <div className="hp-label"><span>เลเวล</span><span>{XP_PER_LEVEL - into} XP to LV {level + 1}</span></div>
              <XpBar value={into} max={XP_PER_LEVEL} label="ไปเลเวลถัดไป" />
              <div className="hp-xp-meta"><span>{xp} XP</span><span>LeetCode {lcDone}/{lcTotal}</span></div>
            </div>

            <div className="wk-row">
              <WeekStrip week={week} />
              <span className="small muted">{streak > 0 ? `streak ${streak} วัน` : 'ยังไม่ได้ฝึกวันนี้'}</span>
            </div>
            <Link className="btn primary hp-cta" to={`/ch/${next.slug}`}>
              {solved > 0 ? `เรียนต่อ: บท ${next.num} ${next.title}` : 'เริ่มบทแรก'} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="path-head">
          <h2>เส้นทางเรียน</h2>
          <span className="muted small">ผ่านแล้ว {solved} จาก {total} ข้อ</span>
        </div>
        <Trail nextSlug={next.slug} />
      </section>
    </>
  );
}

// ---------- winding learning trail ----------
const ROW = 132;
/** horizontal position (percent) of the i-th stop: a gentle wave, not a straight line */
const xAt = (i: number) => 50 + 30 * Math.sin(i * 0.95 + 0.4);
const xMobile = (i: number) => 14 + 7 * Math.sin(i * 1.3);

function curve(xs: number[]): string {
  return xs.map((x, i) => {
    const y = i * ROW + ROW / 2;
    if (i === 0) return `M ${x} ${y}`;
    const px = xs[i - 1], py = y - ROW;
    return `C ${px} ${py + ROW / 2}, ${x} ${y - ROW / 2}, ${x} ${y}`;
  }).join(' ');
}

function Trail({ nextSlug }: { nextSlug: string }) {
  const list = chapters.filter((c) => c.slug !== 'exam');
  const stops = list.map((c) => {
    const probs = catalog.filter((p) => p.chapter === c.slug);
    const done = probs.filter((p) => getStatus(p.code) === 'solved').length;
    return { c, done, n: probs.length, complete: probs.length > 0 && done === probs.length };
  });
  // the trail is coloured up to the stop you are on now
  const reached = Math.max(0, stops.findIndex((s) => s.c.slug === nextSlug));
  const h = list.length * ROW;
  const desk = list.map((_, i) => xAt(i)), mob = list.map((_, i) => xMobile(i));

  return (
    <div className="trail" style={{ height: h }}>
      {[['desk', desk], ['mob', mob]].map(([k, xs]) => (
        <svg key={k as string} className={`trail-svg ${k}`} viewBox={`0 0 100 ${h}`} preserveAspectRatio="none" aria-hidden="true">
          <path className="trail-track" d={curve(xs as number[])} vectorEffect="non-scaling-stroke" />
          <path className="trail-done" d={curve((xs as number[]).slice(0, reached + 1))} vectorEffect="non-scaling-stroke" />
        </svg>
      ))}
      <ol className="trail-list">
        {stops.map(({ c, done, n, complete }, i) => {
          const here = c.slug === nextSlug;
          const pct = n ? (done / n) * 100 : 0;
          const side = desk[i] < 50 ? 'right' : 'left';
          const style = { '--x': `${desk[i]}%`, '--xm': `${mob[i]}%`, top: i * ROW, height: ROW, '--p': `${pct}%` } as CSSProperties;
          const node = (
            <span className="trail-node" aria-hidden="true">
              <span className="trail-num">{complete ? '✓' : c.num}</span>
              {here && <span className="trail-here">อยู่ตรงนี้</span>}
            </span>
          );
          const card = (
            <span className="trail-card">
              <span className="trail-title">{c.title}<span className="th">{c.thaiTitle}</span></span>
              <span className="trail-blurb">{c.ready ? c.blurb : 'บทนี้ยังไม่มีบทเรียนในเว็บ'}</span>
              {n > 0 && <span className="trail-meta"><span className="trail-bar"><i style={{ width: `${pct}%` }} /></span>{done}/{n} ข้อ</span>}
            </span>
          );
          const cls = `trail-stop ${side} ${complete ? 'done' : ''} ${here ? 'here' : ''} ${c.ready ? '' : 'locked'}`;
          return (
            <li key={c.slug} className={cls} style={style}>
              {c.ready ? <Link to={`/ch/${c.slug}`} className="trail-link">{node}{card}</Link> : <div className="trail-link">{node}{card}</div>}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
