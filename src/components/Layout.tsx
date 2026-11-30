import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

function currentTheme(): Theme {
  const set = document.documentElement.dataset.theme;
  if (set === 'light' || set === 'dark') return set;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

// Pages that belong together share one nav entry and a tab row at the top of the page.
const HUBS = [
  { label: 'โจทย์', tabs: [{ to: '/plan', label: 'โจทย์ทั้งหมด' }, { to: '/assigned', label: 'ตารางที่ได้รับมอบหมาย' }] },
  { label: 'เตรียมสอบ', tabs: [{ to: '/exam', label: 'เส้นทางสอบ' }, { to: '/mock', label: 'จำลองสอบ' }, { to: '/review', label: 'ทบทวน' }] },
];
const h2label = (l: string) => `หน้าในหมวด${l}`;

export default function Layout() {
  const { pathname } = useLocation();
  const hub = HUBS.find((h) => h.tabs.some((t) => t.to === pathname));
  const [theme, setTheme] = useState<Theme>(currentTheme);
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  const toggle = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('algo-lab:theme', next); } catch { /* ignore */ }
    window.dispatchEvent(new Event('algo-lab:theme'));
    setTheme(next);
  };

  return (
    <>
      <header className="topbar">
        <NavLink to="/" className="brand" aria-label="Algo Lab หน้าแรก">
          <span className="brand-mark" aria-hidden="true"><i /><i /><i /></span>
          <span className="word">Algo Lab</span>
        </NavLink>
        <nav>
          <NavLink to="/" end>บทเรียน</NavLink>
          <NavLink to="/notes">สรุปเนื้อหา</NavLink>
          {HUBS.map((h) => (
            <NavLink key={h.label} to={h.tabs[0].to} className={() => (hub === h ? 'active' : '')}>{h.label}</NavLink>
          ))}
        </nav>
        <button className="theme-toggle" onClick={toggle} aria-label={theme === 'dark' ? 'เปลี่ยนเป็นธีมสว่าง' : 'เปลี่ยนเป็นธีมมืด'} title="สลับธีม">
          {theme === 'dark' ? '☀' : '☾'}
        </button>
      </header>
      <main className={pathname.startsWith('/p/') ? 'main wide' : 'main'}>
        {hub && (
          <nav className="hub-tabs" aria-label={h2label(hub.label)}>
            {hub.tabs.map((t) => (
              <NavLink key={t.to} to={t.to} end>{t.label}</NavLink>
            ))}
          </nav>
        )}
        <Outlet />
      </main>
    </>
  );
}
