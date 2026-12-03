import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { dateLabel, daysUntil, EXAMS, examProgress, type ExamId } from '../data/exams';

/** How many days the ring represents when full: the last two weeks before an exam. */
const WINDOW_DAYS = 14;
const pad = (n: number) => String(n).padStart(2, '0');

/** Exam countdown: a ring that empties as the day approaches, the day count, and a live hours:minutes:seconds clock. */
export default function ExamCountdown({ id }: { id: ExamId }) {
  const exam = EXAMS.find((e) => e.id === id)!;
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);

  const [y, m, d] = exam.date.split('-').map(Number);
  const start = new Date(y, m - 1, d).getTime();     // 00:00 of the exam day
  const left = Math.max(0, start - now);
  const days = daysUntil(exam.date);
  const { done, total } = examProgress(id);
  // urgent = tomorrow or today: red, pulsing, and the ring switches to "hours left of the last day"
  const state = days < 0 ? 'past' : days <= 1 ? 'urgent' : days <= 3 ? 'soon' : '';
  const alert = days === 0 ? 'สอบวันนี้!' : days === 1 ? 'พรุ่งนี้สอบ!' : days <= 3 ? `อีก ${days} วัน เร่งทบทวน` : '';

  const frac = state === 'urgent' ? Math.min(1, left / 86400000) : Math.min(1, left / (WINDOW_DAYS * 86400000));
  const R = 34, C = 2 * Math.PI * R;
  const h = Math.floor(left / 3600000), mi = Math.floor((left % 3600000) / 60000), s = Math.floor((left % 60000) / 1000);

  return (
    <Link to={`/exam?tab=${id}`} className={`cd ${state}`} aria-label={`${exam.title} อีก ${Math.max(days, 0)} วัน`}>
      <span className="cd-ring" aria-hidden="true">
        <svg viewBox="0 0 80 80">
          <circle className="cd-track" cx="40" cy="40" r={R} />
          <circle className="cd-arc" cx="40" cy="40" r={R} strokeDasharray={C} strokeDashoffset={C * (1 - frac)} />
        </svg>
        <span className="cd-num">
          {days > 0 ? <><b>{days}</b><i>วัน</i></> : <b className="cd-word">{days === 0 ? 'วันนี้' : 'จบแล้ว'}</b>}
        </span>
      </span>
      <span className="cd-body">
        {alert && <span className="cd-alert" role="status"><i aria-hidden="true">!</i>{alert}</span>}
        <span className="cd-name">{exam.title} <span className="cd-tag">D-{Math.max(days, 0)}</span></span>
        <span className="cd-meta">{dateLabel(exam.date)} · {exam.kind}</span>
        {left > 0 && (
          <span className="cd-clock" aria-hidden="true">
            <span><b>{h}</b><i>ชม.</i></span><span className="sep">:</span>
            <span><b>{pad(mi)}</b><i>นาที</i></span><span className="sep">:</span>
            <span><b>{pad(s)}</b><i>วินาที</i></span>
          </span>
        )}
        <span className="cd-bar"><i style={{ width: `${total ? (done / total) * 100 : 0}%` }} /></span>
        <span className="cd-meta">เตรียมแล้ว {done}/{total} {id === 'grader' ? 'ข้อ' : 'หัวข้อ'}</span>
      </span>
    </Link>
  );
}
