import { useMemo, useState } from 'react';
import StepShell, { type VFrame } from './StepShell';
import { AdjList, Chips, GraphSvg } from './parts';
import { G_EDGES, G_NODES, adjacency, edgeKey } from './graphData';

type Algo = 'adj' | 'bfs' | 'dfs' | 'kruskal';

// Real C++ (nodes are letters here only to make the picture easier to read; in code they are 0..n-1).
const CODE: Record<Algo, string[]> = {
  adj: [
    'int n, m;  cin >> n >> m;          // n โหนด, m เส้น',
    'vector<vector<int>> adj(n);        // adj[u] = vector เพื่อนบ้านของ u',
    'for (int i = 0; i < m; i++) {',
    '  int u, v;  cin >> u >> v;        // อ่านเส้น u–v หนึ่งเส้น',
    '  adj[u].push_back(v);             // จาก u ไป v ได้',
    '  adj[v].push_back(u);             // ไม่มีทิศ: จาก v กลับ u ได้ด้วย',
    '}',
    'for (auto &a : adj)                // (ไม่บังคับ) เรียงเพื่อนบ้าน',
    '  sort(a.begin(), a.end());        // ให้ไล่ตามลำดับเดิมทุกครั้ง',
  ],
  bfs: [
    'vector<int> dist(n, -1);      // -1 = ยังไม่เคยเห็น',
    'queue<int> q;',
    'dist[s] = 0;  q.push(s);      // เริ่มที่ต้นทาง s',
    'while (!q.empty()) {',
    '  int u = q.front();  q.pop(); // หยิบโหนดที่รอนานสุด',
    '  for (int v : adj[u]) {      // ไล่เพื่อนบ้านทุกตัวของ u',
    '    if (dist[v] != -1) continue;  // เห็นแล้ว ข้าม',
    '    dist[v] = dist[u] + 1;    // ไกลกว่า u อีกหนึ่งก้าว',
    '    q.push(v);                // ต่อท้ายคิว รอสำรวจทีหลัง',
    '  }',
    '}',
  ],
  dfs: [
    'vector<bool> seen(n, false);',
    'void dfs(int u) {',
    '  seen[u] = true;             // ทำเครื่องหมายทันทีที่เข้า',
    '  for (int v : adj[u])        // ไล่เพื่อนบ้านตามลำดับใน adj[u]',
    '    if (!seen[v])             // เคยเยี่ยมแล้ว ไม่ลงไปซ้ำ',
    '      dfs(v);                 // ลงไปลึกก่อน แล้วค่อยกลับมาดูตัวถัดไป',
    '}                             // จบ = ถอยกลับไปหาคนที่เรียกมา',
  ],
  kruskal: [
    'sort(edges ตามน้ำหนัก);',
    'for (แต่ละเส้น (u, v, w) ตามลำดับ)',
    '  if (find(u) != find(v)) {   // คนละกลุ่ม',
    '    unite(u, v);  เลือกเส้นนี้;  total += w;',
    '  }                           // ไม่งั้นเกิดวงรอบ → ข้าม',
  ],
};

const NAMES: Record<Algo, string> = { adj: 'สร้าง adj[]', bfs: 'BFS', dfs: 'DFS', kruskal: 'Kruskal (MST)' };
const IDS = G_NODES.map((n) => n.id);
const emptyAdj = () => Object.fromEntries(IDS.map((id) => [id, [] as string[]]));
const fullAdj = () => Object.fromEntries(Object.entries(adjacency()).map(([u, vs]) => [u, vs.map((x) => x.to)]));
const list = (xs: string[]) => `[${xs.join(', ')}]`;

function adjFrames(): VFrame[] {
  const frames: VFrame[] = [];
  const adj = emptyAdj();
  const edgeCls: Record<string, string> = {};
  for (const e of G_EDGES) edgeCls[`${e.a}-${e.b}`] = 'hide';
  const snap = (fresh: string[] = []) => (
    <div className="viz-col">
      <GraphSvg showW={false} nodeCls={{}} edgeCls={{ ...edgeCls }} />
      <AdjList adj={structuredClone(adj)} fresh={fresh} />
    </div>
  );
  frames.push({ line: 1, msg: 'กราฟในคอมพิวเตอร์ไม่ได้เก็บเป็นรูป แต่เก็บเป็น "รายชื่อเพื่อนบ้าน" ของแต่ละโหนด: adj[u] คือ vector ของโหนดที่ติดกับ u ตอนเริ่มทุกแถวว่าง', vars: [['n', IDS.length], ['m', G_EDGES.length]], stage: snap() });
  G_EDGES.forEach((e, k) => {
    const key = `${e.a}-${e.b}`;
    edgeCls[key] = 'try';
    frames.push({ line: 3, msg: `อ่านเส้นที่ ${k + 1}: ${e.a}–${e.b}`, vars: [['i', k], ['u', e.a], ['v', e.b]], stage: snap() });
    adj[e.a].push(e.b);
    frames.push({ line: 4, msg: `adj[${e.a}].push_back(${e.b}): จาก ${e.a} เดินไป ${e.b} ได้ ตอนนี้ adj[${e.a}] = ${list(adj[e.a])}`, tone: 'good', vars: [['u', e.a], ['v', e.b]], stage: snap([`${e.a}>${e.b}`]) });
    adj[e.b].push(e.a);
    edgeCls[key] = 'use';
    frames.push({ line: 5, msg: `adj[${e.b}].push_back(${e.a}): เส้นไม่มีทิศ จึงต้องใส่ขากลับด้วย ไม่อย่างนั้นจาก ${e.b} จะมองไม่เห็น ${e.a}`, tone: 'good', vars: [['u', e.a], ['v', e.b]], stage: snap([`${e.b}>${e.a}`]) });
  });
  for (const u of IDS) adj[u].sort();
  frames.push({ line: 8, msg: 'เรียงเพื่อนบ้านในแต่ละแถว (ไม่บังคับ แต่ทำให้ลำดับการเดินคงที่) เสร็จแล้ว: เส้นหนึ่งเส้นปรากฏสองครั้ง จึงมีทั้งหมด 2m = 24 รายการ ใช้หน่วยความจำ O(n + m)', tone: 'good', vars: [['รายการทั้งหมด', 2 * G_EDGES.length]], stage: snap() });
  frames.push({ line: 5, msg: 'วิธีใช้: "for (int v : adj[u])" คือไล่ทุกตัวในแถว adj[u] ใช้เวลาเท่าจำนวนเพื่อนบ้าน (degree) ของ u ไม่ต้องไล่ทั้ง n โหนดเหมือนตาราง n×n ต่อไปดูแท็บ BFS / DFS ว่ามันถูกใช้อย่างไร', vars: [['ตัวอย่าง', `adj[E] = ${list(adj.E)}`]], stage: snap() });
  return frames;
}

function bfsFrames(): VFrame[] {
  const adj = fullAdj();
  const frames: VFrame[] = [];
  const nodeCls: Record<string, string> = {}, edgeCls: Record<string, string> = {}, dist: Record<string, number> = {};
  let queue: string[] = [];
  const snap = (u: string | null, v: string | null = null) => (
    <div className="viz-col">
      <GraphSvg showW={false} nodeCls={{ ...nodeCls, ...(u ? { [u]: 'cur' } : {}) }} edgeCls={{ ...edgeCls, ...(u && v ? { [edgeKey(u, v)]: edgeCls[edgeKey(u, v)] === 'use' ? 'use' : 'try' } : {}) }} label={{ ...dist }} />
      <Chips title="คิว (หน้า → หลัง)" items={queue} cls="pen" />
      <AdjList adj={adj} cur={u} curV={v} seen={new Set(Object.keys(dist))} />
    </div>
  );
  frames.push({ line: 0, msg: 'ทุกโหนดเริ่มที่ dist = −1 แปลว่า "ยังไม่เคยเห็น" BFS จะเติมระยะ (จำนวนเส้นน้อยสุดจากต้นทาง) ทีละชั้น ตัวเลขสีน้ำเงินเหนือโหนดคือ dist', vars: [['s', 'A']], stage: snap(null) });
  dist.A = 0; nodeCls.A = 'seen'; queue = ['A'];
  frames.push({ line: 2, msg: 'ต้นทางคือ A: dist[A] = 0 แล้วใส่ A ลงคิว คิวคือ "รายการโหนดที่เห็นแล้วแต่ยังไม่ได้สำรวจเพื่อนบ้าน"', vars: [['dist[A]', 0], ['ขนาดคิว', 1]], stage: snap(null) });
  while (queue.length) {
    const u = queue[0]; queue = queue.slice(1);
    nodeCls[u] = 'done';
    frames.push({ line: 4, msg: `ดึง ${u} ออกจากหน้าคิว (ระยะ ${dist[u]}) ต่อไปจะไล่ทุกตัวใน adj[${u}] = ${list(adj[u])} ทีละตัว (แถวที่ไฮไลต์ด้านล่าง)`, vars: [['u', u], ['dist[u]', dist[u]], ['ขนาดคิว', queue.length]], stage: snap(u) });
    for (const to of adj[u]) {
      const key = edgeKey(u, to);
      if (to in dist) {
        if (edgeCls[key] !== 'use') edgeCls[key] = 'skip';
        frames.push({ line: 6, msg: `v = ${to}: dist[${to}] = ${dist[to]} ไม่ใช่ −1 แปลว่าเคยเห็นแล้ว (มีระยะที่สั้นกว่าหรือเท่ากันอยู่แล้ว) → continue ข้ามไปตัวถัดไป`, tone: 'bad', vars: [['u', u], ['v', to], ['dist[v]', dist[to]]], stage: snap(u, to) });
      } else {
        dist[to] = dist[u] + 1; nodeCls[to] = 'seen'; edgeCls[key] = 'use'; queue = [...queue, to];
        frames.push({ line: 7, msg: `v = ${to}: dist[${to}] = −1 ยังไม่เคยเห็น → dist[${to}] = dist[${u}] + 1 = ${dist[to]} แล้วต่อท้ายคิว คิวตอนนี้ ${list(queue)}`, tone: 'good', vars: [['u', u], ['v', to], ['dist[v]', dist[to]], ['ขนาดคิว', queue.length]], stage: snap(u, to) });
      }
    }
    frames.push({ line: 3, msg: `ไล่ adj[${u}] ครบแล้ว กลับไปเช็ก while: ${queue.length ? `คิวยังมี ${list(queue)} → ทำต่อ` : 'คิวว่าง → จบ'}`, tone: 'back', vars: [['ขนาดคิว', queue.length]], stage: snap(null) });
  }
  frames.push({ line: 10, msg: 'ทุกโหนดได้ระยะแล้ว เพราะคิวเป็น "เข้าก่อนออกก่อน" โหนดระยะ 1 ถูกสำรวจหมดก่อนโหนดระยะ 2 ระยะที่ได้จึงน้อยที่สุดเสมอ เส้นสีเขียวคือต้นไม้ BFS แต่ละโหนดถูกใส่คิวครั้งเดียว และแต่ละเส้นถูกดูสองครั้ง → O(n + m)', tone: 'good', stage: snap(null) });
  return frames;
}

function dfsFrames(): VFrame[] {
  const adj = fullAdj();
  const frames: VFrame[] = [];
  const nodeCls: Record<string, string> = {}, edgeCls: Record<string, string> = {}, order: Record<string, number> = {};
  const stack: string[] = [];
  let t = 0;
  const snap = (u: string | null, v: string | null = null) => (
    <div className="viz-col">
      <GraphSvg showW={false} nodeCls={{ ...nodeCls, ...(u ? { [u]: 'cur' } : {}) }} edgeCls={{ ...edgeCls }} label={{ ...order }} />
      <Chips title="call stack (ล่าง → บน)" items={stack.map((x) => `dfs(${x})`)} cls="pen" />
      <AdjList adj={adj} cur={u} curV={v} seen={new Set(Object.keys(order))} />
    </div>
  );
  frames.push({ line: 0, msg: 'DFS เดินลึกไปเรื่อย ๆ จนไปต่อไม่ได้ แล้วถอยกลับมาลองทางอื่น ใช้ recursion ซึ่งตัว call stack ทำหน้าที่จำทางกลับให้ ตัวเลขเหนือโหนดคือลำดับที่ถูกเยี่ยม', stage: snap(null) });
  const dfs = (u: string, from: string | null) => {
    order[u] = ++t; nodeCls[u] = 'seen'; stack.push(u);
    if (from) edgeCls[edgeKey(from, u)] = 'use';
    frames.push({ line: 2, msg: `เข้า dfs(${u}): seen[${u}] = true เป็นโหนดลำดับที่ ${t} แล้วจะไล่ adj[${u}] = ${list(adj[u])}`, vars: [['u', u], ['ลำดับ', t], ['ความลึก', stack.length]], stage: snap(u) });
    for (const to of adj[u]) {
      if (to in order) {
        if (to !== from && edgeCls[edgeKey(u, to)] !== 'use') edgeCls[edgeKey(u, to)] = 'skip';
        frames.push({ line: 4, msg: `v = ${to}: seen[${to}] เป็น true แล้ว${to === from ? ` (คือโหนดที่เราเพิ่งมาจาก)` : ''} → ไม่ลงไป ดูตัวถัดไปใน adj[${u}]`, tone: 'bad', vars: [['u', u], ['v', to]], stage: snap(u, to) });
      } else {
        frames.push({ line: 5, msg: `v = ${to}: ยังไม่เคยเยี่ยม → เรียก dfs(${to}) ทันที งานที่เหลือใน adj[${u}] ถูกพักไว้บน stack ก่อน`, vars: [['u', u], ['v', to]], stage: snap(u, to) });
        dfs(to, u);
        frames.push({ line: 3, msg: `dfs(${to}) จบ ถอยกลับมาที่ ${u} แล้วไล่ adj[${u}] ต่อจากตัวที่ค้างไว้`, tone: 'back', vars: [['u', u], ['ความลึก', stack.length]], stage: snap(u) });
      }
    }
    stack.pop(); nodeCls[u] = 'done';
    frames.push({ line: 6, msg: `ไล่ adj[${u}] ครบ ไม่มีทางไปต่อ → dfs(${u}) จบ โหนดนี้กลายเป็นสีเขียว (เสร็จสมบูรณ์)`, tone: 'back', vars: [['ความลึก', stack.length]], stage: snap(null) });
  };
  dfs('A', null);
  frames.push({ line: 6, msg: 'dfs(A) จบ ทุกโหนดที่ไปถึงได้ถูกเยี่ยมครบ เส้นสีเขียวคือต้นไม้ DFS เส้นประสีแดงคือเส้นที่ชี้กลับไปหาโหนดที่เยี่ยมแล้ว (ในกราฟไม่มีทิศ เส้นแบบนี้แปลว่ามีวงรอบ) เวลา O(n + m)', tone: 'good', stage: snap(null) });
  return frames;
}

function kruskalFrames(): VFrame[] {
  const sorted = [...G_EDGES].sort((p, q) => p.w - q.w || p.a.localeCompare(q.a));
  const parent: Record<string, string> = {};
  for (const n of IDS) parent[n] = n;
  const find = (x: string): string => (parent[x] === x ? x : (parent[x] = find(parent[x])));
  const frames: VFrame[] = [];
  const edgeCls: Record<string, string> = {};
  let total = 0, picked = 0;
  const comps = () => {
    const g: Record<string, string[]> = {};
    for (const n of IDS) (g[find(n)] ||= []).push(n);
    return Object.values(g).map((x) => x.join(''));
  };
  const snap = () => (
    <div className="viz-col">
      <GraphSvg nodeCls={{}} edgeCls={{ ...edgeCls }} />
      <Chips title="กลุ่มที่เชื่อมกัน" items={comps()} cls="pen" />
    </div>
  );
  frames.push({ line: 0, msg: 'เรียงเส้นตามน้ำหนักจากน้อยไปมาก แล้วลองใส่ทีละเส้น ถ้าไม่ทำให้เกิดวงรอบก็เลือก ตัวเลขบนเส้นคือน้ำหนัก', vars: [['เส้นทั้งหมด', sorted.length]], stage: snap() });
  for (const e of sorted) {
    const key = `${e.a}-${e.b}`;
    edgeCls[key] = 'try';
    frames.push({ line: 2, msg: `ลองเส้น ${e.a}–${e.b} (น้ำหนัก ${e.w}): ${e.a} อยู่กลุ่ม ${comps().find((c) => c.includes(e.a))}, ${e.b} อยู่กลุ่ม ${comps().find((c) => c.includes(e.b))}`, vars: [['w', e.w], ['รวม', total]], stage: snap() });
    if (find(e.a) !== find(e.b)) {
      parent[find(e.a)] = find(e.b); edgeCls[key] = 'use'; total += e.w; picked++;
      frames.push({ line: 3, msg: `คนละกลุ่ม → เลือก รวมสองกลุ่มเป็นหนึ่ง (น้ำหนักรวม ${total})`, tone: 'good', vars: [['รวม', total], ['เลือกแล้ว', picked]], stage: snap() });
      if (picked === IDS.length - 1) break;
    } else {
      edgeCls[key] = 'skip';
      frames.push({ line: 4, msg: 'อยู่กลุ่มเดียวกันแล้ว ถ้าเพิ่มเส้นนี้จะเกิดวงรอบ → ข้าม', tone: 'bad', vars: [['รวม', total]], stage: snap() });
    }
  }
  frames.push({ line: 4, msg: `ได้ต้นไม้แผ่ทั่ว (MST) ครบ ${IDS.length - 1} เส้นสำหรับ ${IDS.length} โหนด น้ำหนักรวมน้อยสุด = ${total}`, tone: 'good', vars: [['รวม', total]], stage: snap() });
  return frames;
}

const BUILD: Record<Algo, () => VFrame[]> = { adj: adjFrames, bfs: bfsFrames, dfs: dfsFrames, kruskal: kruskalFrames };

export default function GraphViz() {
  const [algo, setAlgo] = useState<Algo>('adj');
  const frames = useMemo(() => BUILD[algo](), [algo]);
  const options = (
    <div className="seg" role="group" aria-label="อัลกอริทึม">
      {(Object.keys(NAMES) as Algo[]).map((k) => <button key={k} className={algo === k ? 'on' : ''} onClick={() => setAlgo(k)}>{NAMES[k]}</button>)}
    </div>
  );
  return <StepShell frames={frames} code={CODE[algo]} title={NAMES[algo]} resetKey={algo} options={options} label="ตัวจำลองกราฟ" />;
}
