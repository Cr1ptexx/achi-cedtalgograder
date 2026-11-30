import type { Chapter } from './types';
import { advancedChapters } from './chapters-adv';
import { QUIZZES } from './quizzes';

// Concept text is our own summary, organised to follow the course slide decks
// (algo/01-brute-force.pdf, algo/02-sorting.pdf) without copying them.
const allChapters: Chapter[] = [
  {
    slug: 'brute-force',
    num: '01',
    title: 'Brute Force',
    thaiTitle: 'ลองทุกแบบ',
    blurb: 'นิยามว่าคำตอบหน้าตาแบบไหน ไล่สร้างผู้สมัครทุกตัว แล้วเช็กทีละตัว',
    ready: true,
    visualizer: 'permutation',
    concepts: [
      {
        title: 'มองโจทย์เป็น CSP',
        body: 'ก่อนเขียนโค้ด ตอบ 3 คำถามให้ได้: (1) คำตอบหนึ่งตัวหน้าตาเป็นอย่างไร (candidate solution) (2) ผู้สมัครทั้งหมดมีอะไรบ้าง (candidate set) (3) เช็กอย่างไรว่าผู้สมัครตัวนี้ใช้ได้ (satisfaction condition) ตอบครบแล้ว brute force คือการวนทุกตัวในเซตแล้วเช็ก เวลาที่ใช้ ≈ |เซต| × เวลาเช็กหนึ่งครั้ง',
      },
      {
        title: 'COP: เมื่อต้องการ "ดีที่สุด"',
        body: 'ถ้าโจทย์ไม่ได้ถามแค่ "มีไหม" แต่ถาม "มากสุด/น้อยสุด" ให้เพิ่มฟังก์ชันเป้าหมาย (objective) แล้วจำค่าที่ดีที่สุดไว้ ต่างจาก CSP ตรงที่หยุดกลางทางไม่ได้ ต้องดูครบทุกตัว (หรือพิสูจน์ได้ว่าที่เหลือไม่มีทางดีกว่า)',
      },
      {
        title: 'เซตผู้สมัครเล็กลง = เร็วขึ้น',
        body: 'โจทย์เดียวกันนิยามเซตผู้สมัครได้หลายแบบ เช่น หาคู่ที่บวกกันได้ K จะลองทุก (p, q) แล้วเช็ก p ≠ q หรือจะลองเฉพาะ p < q เลยก็ได้ แบบหลังเซตเล็กกว่าครึ่งหนึ่งและเงื่อนไขก็ง่ายลง',
      },
      {
        title: 'Combination: เลือก / ไม่เลือก',
        body: 'ของ n ชิ้น ตัดสินใจทีละชิ้นว่าจะหยิบ (1) หรือไม่หยิบ (0) recursion ลึก n ชั้น แตกกิ่งละ 2 → 2ⁿ แบบ ลำดับการลอง 0 ก่อนหรือ 1 ก่อน มีผลต่อลำดับของผลลัพธ์',
        code: `void combi(int len) {
    if (len == n) { print(sol); return; }
    sol[len] = 0; combi(len + 1);   // ไม่หยิบชิ้นที่ len
    sol[len] = 1; combi(len + 1);   // หยิบชิ้นที่ len
}`,
      },
      {
        title: 'Permutation: ใช้ used[]',
        body: 'แต่ละขั้นเลือกว่าช่องที่ len จะเป็นของชิ้นไหน มีให้เลือก n ทาง แต่ห้ามเลือกซ้ำ จึงต้องมี used[] กลับขึ้นมาจาก recursion แล้วต้องคืน used เป็น false ด้วย',
        code: `void perm(int len) {
    if (len == n) { print(sol); return; }
    for (int i = 0; i < n; i++) {
        if (used[i]) continue;
        used[i] = true;  sol[len] = i;
        perm(len + 1);
        used[i] = false;
    }
}`,
      },
      {
        title: 'ดัดแปลง 4 แบบที่เจอบ่อย',
        body: '• เรียง k จาก n: หยุดที่ len == k แทน n\n• เรียงแบบใช้ซ้ำได้: ตัด used[] ทิ้ง\n• เลือกไม่เกิน k ชิ้น: ส่ง chosen ไปด้วย หยิบได้เมื่อ chosen < k\n• เลือกพอดี k ชิ้น: ไม่หยิบได้เมื่อช่องที่เหลือยังพอให้หยิบครบ และหยิบได้เมื่อ chosen < k (นี่คือ Gen Barcode)',
      },
      {
        title: 'Recursion tree & ตัดกิ่ง',
        body: 'วาดการเรียกฟังก์ชันเป็นต้นไม้ แต่ละโหนดคือหนึ่ง call ใบคือที่ได้ผู้สมัครครบ ถ้ารู้แต่เนิ่น ๆ ว่ากิ่งนี้ผิดแน่ ให้ return เลย ไม่ต้องลงไปถึงใบ (ตัดกิ่ง) นี่คือจุดเริ่มของ backtracking ที่จะเรียนต่อในบท Search',
      },
    ],
    quiz: [], // see quizzes.ts
    complexity: [
      { name: 'Brute force ทั่วไป', time: 'O(|S| · T)', note: '|S| = ขนาดเซตผู้สมัคร, T = เวลาเช็ก' },
      { name: 'Combination (2ⁿ)', time: 'O(2ⁿ · n)', note: 'n ≤ ~25' },
      { name: 'เลือกพอดี k จาก n', time: 'O(C(n,k) · n)', note: 'ขึ้นกับ k' },
      { name: 'Permutation (n!)', time: 'O(n! · n)', note: 'n ≤ ~10' },
      { name: 'เรียง k จาก n แบบซ้ำได้', time: 'O(nᵏ · k)', note: '' },
    ],
    pitfalls: [
      'ลืมคืนค่า used / ตัวนับ หลังเรียก recursion → ผลลัพธ์หายไปครึ่งหนึ่ง',
      'ลำดับการลองค่าในลูปเปลี่ยน = ลำดับผลลัพธ์เปลี่ยน (grader มักเช็กลำดับด้วย)',
      'ส่ง vector แบบ by value ทุก call → ช้ามาก ใช้ reference หรือตัวแปร global',
      'พิมพ์ด้วย endl ทุกบรรทัดตอนผลลัพธ์เยอะ → ช้า ใช้ "\\n" แทน',
    ],
  },
  {
    slug: 'sorting',
    num: '02',
    title: 'Sorting',
    thaiTitle: 'การเรียงลำดับ',
    blurb: 'อัลกอริทึมเรียงข้อมูลคลาสสิก เขียนเองได้ และวิเคราะห์เวลาได้',
    ready: true,
    visualizer: 'sorting',
    concepts: [
      {
        title: 'ภาพรวม',
        body: 'ทุกตัวในบทนี้อาศัยการ "เทียบ" สองค่า selection กับ insertion เป็น O(n²) ส่วนรุ่นปรับปรุงคือ heap sort (O(n log n)) กับ shell sort ส่วน merge sort กับ quick sort จะเรียนในบท Divide & Conquer และ radix sort (ไม่ต้องเทียบ) เรียนไปแล้วในวิชา Data Structure',
      },
      {
        title: 'Selection sort',
        body: 'แบ่งอาร์เรย์เป็นส่วนยังไม่เรียง (ซ้าย) กับส่วนเรียงแล้ว (ขวา) ทุกรอบหาตัวมากสุดในส่วนซ้าย แล้ว swap ไปไว้ท้ายส่วนนั้น ส่วนขวาจะโตขึ้นทีละช่อง การหาตัวมากสุดต้องสแกนทุกครั้ง จึงเป็น Θ(n²) เสมอ แม้ข้อมูลจะเรียงอยู่แล้ว',
        code: `for (int pos = n - 1; pos > 0; pos--) {
    int mx = 0;
    for (int i = 1; i <= pos; i++)
        if (A[i] > A[mx]) mx = i;
    swap(A[pos], A[mx]);
}`,
      },
      {
        title: 'Heap sort = selection + heap',
        body: 'จุดช้าของ selection คือการหาตัวมากสุด ถ้ามองส่วนที่ยังไม่เรียงเป็น binary heap จะหาตัวมากสุดได้ทันทีที่ A[0] build heap ครั้งแรกใช้ O(n) แล้วทำ "pop" (swap ตัวบนสุดไปท้าย แล้ว fix down) n−1 รอบ รอบละ O(log n) รวมเป็น O(n log n)',
      },
      {
        title: 'Insertion sort',
        body: 'ทุกรอบหยิบตัวถัดไปจากส่วนที่ยังไม่เรียง แล้วเลื่อนเข้าไปแทรกในส่วนที่เรียงแล้วให้ถูกที่ งานต่อรอบเท่ากับระยะที่มันต้องเดินไปถึงที่ของมัน ถ้าข้อมูลเกือบเรียงแล้ว (ทุกตัวอยู่ใกล้ที่ของตัวเอง) จะเร็วมาก กรณีดีสุดเป็น Θ(n) แย่สุด O(n²)',
        code: `for (int pos = n - 2; pos >= 0; pos--) {
    int tmp = A[pos], i = pos + 1;
    while (i < n && A[i] < tmp) {
        A[i - 1] = A[i];   // เลื่อนมาทางซ้าย
        i++;
    }
    A[i - 1] = tmp;
}`,
      },
      {
        title: 'Shell sort',
        body: 'insertion sort ช้าเพราะขยับได้ทีละช่อง shell sort จึงเลือกระยะห่าง G ขนาดใหญ่ก่อน แบ่งข้อมูลเป็นกลุ่มที่ห่างกัน G แล้ว insertion sort แต่ละกลุ่ม จากนั้นลด G ลงเรื่อย ๆ รอบสุดท้าย G ต้องเป็น 1 เสมอ (คือ insertion sort ปกติ แต่ข้อมูลเกือบเรียงแล้ว) ความเร็วขึ้นกับลำดับของ G ที่เลือก',
      },
      {
        title: 'ใช้ STL ให้คล่อง',
        body: 'ในการแข่งหรือสอบ ใช้ sort() ได้เลย เร็วและพอสำหรับเกือบทุกโจทย์ ส่ง comparator เองได้ ถ้าต้องการให้ค่าที่เท่ากันคงลำดับเดิม ใช้ stable_sort',
        code: `sort(v.begin(), v.end(), [](const P& a, const P& b) {
    if (a.score != b.score) return a.score > b.score; // มากไปน้อย
    return a.name < b.name;                            // เสมอ → ชื่อ
});`,
      },
      {
        title: 'โจทย์ที่ถามเรื่องการเรียง',
        body: 'หลายข้อไม่ได้ให้เรียงจริง แต่ถามว่า "สลับกี่ครั้ง" หรือ "เลื่อนกี่ครั้ง" ให้ถามตัวเองก่อนว่าหลังเรียงเสร็จ แต่ละตัวควรไปอยู่ตรงไหน แล้วนับจากตรงนั้น มักเร็วกว่าการจำลองการเรียงทีละขั้น',
      },
    ],
    quiz: [], // see quizzes.ts
    complexity: [
      { name: 'Selection sort', time: 'Θ(n²)', note: 'เท่ากันทุกกรณี' },
      { name: 'Heap sort', time: 'O(n log n)', note: 'build heap O(n) + pop n−1 ครั้ง' },
      { name: 'Insertion sort', time: 'O(n²), ดีสุด Θ(n)', note: 'เร็วเมื่อเกือบเรียง' },
      { name: 'Shell sort', time: 'ขึ้นกับลำดับ G', note: 'G สุดท้ายต้องเป็น 1' },
      { name: 'Merge / Quick sort', time: 'O(n log n) / เฉลี่ย O(n log n)', note: 'เรียนในบท D&C' },
      { name: 'std::sort', time: 'O(n log n)', note: 'ใช้ได้เกือบทุกโจทย์' },
    ],
    pitfalls: [
      'comparator ต้องเป็น "น้อยกว่าแท้" ห้ามใช้ <= (พังกับ std::sort ได้)',
      'selection แบบ insert ไว้หน้า vector / erase ทุกรอบ ทำให้แต่ละรอบช้าเป็น O(n) โดยไม่จำเป็น ใช้ swap แทน',
      'นับจำนวน swap หรือการเลื่อนบน n ใหญ่ ผลอาจเกิน int ใช้ long long',
      'อ่านนิยามของ "หนึ่งครั้ง" ในโจทย์ให้ดี ว่านับการเทียบ การสลับ หรือการเลื่อน',
    ],
  },
  ...advancedChapters,
];

// quiz questions live in quizzes.ts so they can be edited in one place
export const chapters: Chapter[] = allChapters.map((c) => (c.slug === 'exam' ? c : { ...c, quiz: QUIZZES[c.slug] }));

export const chapterBySlug = new Map(chapters.map((c) => [c.slug, c]));
