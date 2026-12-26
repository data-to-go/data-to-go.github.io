import React, { useEffect, useRef } from 'react';

const SOURCES = [
  'Databases', 'Flat files', 'Websites', 'Mobile Apps', 'Public APIs',
  'IoT Devices', 'PDFs & Docs', 'Scans & Images', 'Logs', 'Blockchain',
];

const DECISIONS = [
  'Management', 'Marketing', 'Sales', 'Pricing', 'Finance',
  'Product', 'Operations', 'Logistics', 'Procurement', 'Risk',
];

const GREEN = '#00754a';
const GREY = '#8b9398';
const SANS = 'Inter, "Helvetica Neue", Arial, sans-serif';
const LABEL =
  'Data from ten kinds of source, starting with databases and flat files, passes through the KeyShred SDK, which encrypts personal fields, saves each new key to a key storage and reuses existing ones, ' +
  'then kept in one encrypted store. An AI agent sends requests to the store and sends out decisions for management, marketing, ' +
  'sales, pricing, finance, product, operations, logistics, procurement and risk. ' +
  'An authorised user reads the store and opens the data with keys from the same key storage.';

type Point = [number, number];
type Curve = [Point, Point, Point, Point];
type Text = { x: number; y: number; text: string; anchor?: 'middle'; plain?: boolean; heading?: boolean };
type Layout = {
  w: number; h: number;
  sourceY: (i: number) => number;
  /** x of the two control points of the lines from the sources. */
  bend: Point;
  sphere: { x: number; y: number; r: number; dots: number; dotScale: number };
  /** The KeyShred SDK, where data is encrypted on its way into the store. */
  encoder: Point;
  encoded: Curve[];
  /** New keys: encoder to key storage. Existing keys: key storage to encoder. */
  keyLines: Curve[];
  agent: Point;
  cubeSize: number;
  /** The agent's request to the store and the answer. */
  agentLines: { request: Curve; answer: Curve };
  /** x of the decision names, and their rows. */
  decisionX: number;
  decisionY: (i: number) => number;
  /** From an agent to the row at `y`; `end` is where the name ends. */
  decisionLine: (cube: Point, y: number, end: number) => Curve;
  keys: Point;
  user: Point;
  /** The user reads the store directly and opens the data with keys from the key storage. */
  userLines: { request: Curve; answer: Curve };
  userKeys: Curve;
  labels: Text[];
};

/** Full page width on desktop. The encoder and the agent stand at equal distances from the sphere. */
const WIDE: Layout = {
  w: 960, h: 450,
  sourceY: (i) => 44 + i * 36,
  bend: [195, 165],
  encoder: [268, 206],
  encoded: [-2, -1, 0, 1, 2].map((n): Curve =>
    [[306, 206 + n * 8], [340, 206 + n * 8], [334, 206 + n * 24], [367 + n * n * 2.7, 206 + n * 24]]),
  keyLines: [[[258, 292], [258, 398], [340, 403], [450, 403]], [[450, 388], [340, 388], [276, 380], [276, 292]]],
  sphere: { x: 480, y: 206, r: 108, dots: 620, dotScale: 1.1 },
  agent: [692, 206], cubeSize: 42,
  agentLines: {
    request: [[654, 192], [610, 192], [630, 164], [584, 164]],
    answer: [[584, 248], [630, 248], [610, 220], [652, 220]],
  },
  decisionX: 868,
  decisionY: (i) => 44 + i * 36,
  decisionLine: ([x, y], ey) => [[x + 36, y], [x + 103, y], [x + 73, ey], [860, ey]],
  keys: [480, 392],
  user: [660, 420],
  userLines: {
    request: [[652, 394], [652, 345], [560, 350], [547, 298]],
    answer: [[566, 284], [580, 335], [668, 335], [668, 393]],
  },
  userKeys: [[507, 392], [580, 392], [560, 420], [633, 420]],
  labels: [
    { x: 0, y: 14, text: 'DATA SOURCES', heading: true },
    { x: 868, y: 14, text: 'DECISIONS', heading: true },
    { x: 226, y: 266, text: 'KeyShred SDK' },
    { x: 226, y: 282, text: 'encrypts personal fields', plain: true },
    { x: 480, y: 86, text: 'Encrypted data', anchor: 'middle' },
    { x: 692, y: 266, text: 'AI agent', anchor: 'middle' },
    { x: 480, y: 435, text: 'Key storage', anchor: 'middle' },
    { x: 693, y: 417, text: 'Authorised user' },
    { x: 693, y: 434, text: 'opens data with a key', plain: true },
  ],
};

/** Tablets. */
const MID: Layout = {
  w: 704, h: 452,
  sourceY: (i) => 44 + i * 38,
  bend: [155, 138],
  encoder: [208, 215],
  encoded: [-2, -1, 0, 1, 2].map((n): Curve =>
    [[239, 215 + n * 7], [256, 215 + n * 7], [252, 215 + n * 20], [272 + n * n * 2.4, 215 + n * 20]]),
  keyLines: [[[204, 308], [204, 382], [262, 391], [331, 391]], [[331, 377], [262, 377], [221, 368], [221, 308]]],
  sphere: { x: 358, y: 215, r: 84, dots: 460, dotScale: 0.95 },
  agent: [530, 215], cubeSize: 36,
  agentLines: {
    request: [[498, 202], [458, 202], [482, 176], [438, 176]],
    answer: [[438, 254], [482, 254], [458, 228], [496, 228]],
  },
  decisionX: 627,
  decisionY: (i) => 44 + i * 38,
  decisionLine: ([x, y], ey) => [[x + 30, y], [x + 70, y], [x + 46, ey], [619, ey]],
  keys: [358, 378],
  user: [488, 420],
  userLines: {
    request: [[480, 394], [480, 340], [416, 345], [403, 294]],
    answer: [[420, 281], [434, 330], [496, 332], [496, 393]],
  },
  userKeys: [[385, 380], [432, 380], [415, 420], [462, 420]],
  labels: [
    { x: 0, y: 14, text: 'DATA SOURCES', heading: true },
    { x: 627, y: 14, text: 'DECISIONS', heading: true },
    { x: 175, y: 268, text: 'KeyShred SDK' },
    { x: 175, y: 284, text: 'encrypts', plain: true },
    { x: 175, y: 299, text: 'personal fields', plain: true },
    { x: 358, y: 117, text: 'Encrypted data', anchor: 'middle' },
    { x: 530, y: 268, text: 'AI agent', anchor: 'middle' },
    { x: 358, y: 420, text: 'Key storage', anchor: 'middle' },
    { x: 520, y: 417, text: 'Authorised user' },
    { x: 520, y: 434, text: 'opens data with a key', plain: true },
  ],
};

const NARROW: Layout = {
  w: 330, h: 754,
  sourceY: (i) => 38 + i * 24,
  bend: [172, 160],
  encoder: [245, 140],
  encoded: [-1, 0, 1].map((n): Curve =>
    [[245 + n * 10, 212], [245 + n * 10, 230], [245 + n * 24, 230], [245 + n * 24, 252 + n * n * 4]]),
  keyLines: [[[225, 213], [218, 297], [120, 272], [120, 303]], [[104, 303], [104, 256], [204, 281], [211, 213]]],
  sphere: { x: 245, y: 330, r: 72, dots: 380, dotScale: 0.85 },
  agent: [245, 472], cubeSize: 34,
  agentLines: {
    request: [[234, 444], [234, 424], [226, 424], [226, 404]],
    answer: [[264, 402], [264, 422], [256, 422], [256, 442]],
  },
  decisionX: 0,
  decisionY: (i) => 528 + i * 24,
  decisionLine: ([x], y, end) => [[x, 504], [x, y - 4], [x - 20, y], [end, y]],
  keys: [107, 330],
  user: [28, 410],
  userLines: {
    request: [[52, 404], [112, 404], [112, 366], [168, 366]],
    answer: [[176, 379], [120, 379], [120, 418], [54, 418]],
  },
  userKeys: [[98, 358], [98, 378], [28, 354], [28, 384]],
  labels: [
    { x: 0, y: 14, text: 'DATA SOURCES', heading: true },
    { x: 245, y: 191, text: 'KeyShred SDK', anchor: 'middle' },
    { x: 252, y: 206, text: 'encrypts personal fields', anchor: 'middle', plain: true },
    { x: 123, y: 419, text: 'Encrypted data' },
    { x: 278, y: 477, text: 'AI agent' },
    { x: 0, y: 335, text: 'Key storage' },
    { x: 0, y: 452, text: 'Authorised user' },
    { x: 0, y: 469, text: 'opens data with a key', plain: true },
    { x: 0, y: 504, text: 'DECISIONS', heading: true },
  ],
};

const textEnd = (s: string) => s.length * 7.1 + 10;

const at = (c: Curve, t: number): Point => {
  const s = 1 - t;
  const f = (k: 0 | 1) =>
    s * s * s * c[0][k] + 3 * s * s * t * c[1][k] + 3 * s * t * t * c[2][k] + t * t * t * c[3][k];
  return [f(0), f(1)];
};
const wrap = (n: number) => ((n % 1) + 1) % 1;

/** Fixed, evenly spread dots on a unit sphere. */
const sphereDots = (n: number) => Array.from({ length: n }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / n;
  const a = i * 2.39996;
  const flat = Math.sqrt(1 - y * y);
  return { x: flat * Math.cos(a), y, z: flat * Math.sin(a) };
});

const ballSprite = (light: string, base: string, edge: string) => {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  const fill = g.createRadialGradient(23, 20, 2, 32, 32, 31);
  fill.addColorStop(0, light);
  fill.addColorStop(0.45, base);
  fill.addColorStop(1, edge);
  g.fillStyle = fill;
  g.beginPath();
  g.arc(32, 32, 31, 0, Math.PI * 2);
  g.fill();
  return c;
};

function startScene(canvas: HTMLCanvasElement, l: Layout): () => void {
  const g = canvas.getContext('2d');
  if (!g) return () => undefined;

  const white = ballSprite('#fff', '#fff', '#b4bbbf');

  const ball = (sprite: HTMLCanvasElement, [x, y]: Point, r: number, alpha = 1) => {
    g.globalAlpha = Math.max(0, Math.min(1, alpha));
    g.drawImage(sprite, x - r, y - r, r * 2, r * 2);
    g.globalAlpha = 1;
  };
  const dot = (color: string, [x, y]: Point, r: number, alpha = 1) => {
    g.globalAlpha = Math.max(0, Math.min(1, alpha));
    g.fillStyle = color;
    g.beginPath();
    g.arc(x, y, r, 0, Math.PI * 2);
    g.fill();
    g.globalAlpha = 1;
  };
  /** Readable data is a hollow dot, encrypted data a solid one. */
  const hollow = ([x, y]: Point, alpha: number) => {
    dot(GREEN, [x, y], 3, alpha);
    dot('#fbfcfc', [x, y], 1.6, alpha);
  };
  const key = ([x, y]: Point, alpha: number) => {
    g.globalAlpha = Math.max(0, Math.min(1, alpha));
    g.strokeStyle = '#000';
    g.lineWidth = 1.8;
    g.beginPath();
    g.arc(x - 4, y, 3, 0, Math.PI * 2);
    g.moveTo(x - 1, y); g.lineTo(x + 7, y); g.lineTo(x + 7, y + 3);
    g.moveTo(x + 4, y); g.lineTo(x + 4, y + 3);
    g.stroke();
    g.globalAlpha = 1;
  };
  const poly = (pts: Point[], fill: string, stroke?: string) => {
    g.beginPath();
    pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
    g.closePath();
    g.fillStyle = fill;
    g.fill();
    if (stroke) { g.strokeStyle = stroke; g.lineWidth = 1; g.stroke(); }
  };
  const iso = (ox: number, oy: number, u: number) => (x: number, y: number, z: number): Point =>
    [ox + (x - y) * 0.866 * u, oy + (x + y) * 0.5 * u - z * u];

  const cube = ([x, y]: Point, u: number, [left, right, top]: string[]) => {
    const p = iso(x, y, u);
    const h = 0.5;
    poly([p(-h, h, -h), p(h, h, -h), p(h, h, h), p(-h, h, h)], left);
    poly([p(h, -h, -h), p(h, h, -h), p(h, h, h), p(h, -h, h)], right);
    poly([p(-h, -h, h), p(h, -h, h), p(h, h, h), p(-h, h, h)], top);
  };

  const { x: cx, y: cy, r: R, dots, dotScale } = l.sphere;
  const records = sphereDots(dots);
  const person = ([x, y]: Point) => {
    g.beginPath();
    g.arc(x, y, 23, 0, Math.PI * 2);
    g.fillStyle = '#fbfcfc';
    g.fill();
    g.strokeStyle = GREY;
    g.lineWidth = 1.3;
    g.stroke();
    g.fillStyle = '#000';
    g.beginPath();
    g.arc(x, y - 6, 6, 0, Math.PI * 2);
    g.fill();
    g.beginPath();
    g.arc(x, y + 13, 11, Math.PI, 0);
    g.fill();
  };

  // Key storage: a black drum with a padlock.
  const keyStorage = ([x, y]: Point) => {
    const w = 23, top = y - 16, bottom = y + 18, e = 7;
    g.fillStyle = '#000';
    g.beginPath();
    g.ellipse(x, bottom, w, e, 0, 0, Math.PI);
    g.lineTo(x - w, top);
    g.lineTo(x + w, top);
    g.fill();
    g.fillStyle = '#4a5257';
    g.beginPath();
    g.ellipse(x, top, w, e, 0, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = g.fillStyle = '#fff';
    g.lineWidth = 2.4;
    g.beginPath();
    g.moveTo(x - 5, y + 7); g.lineTo(x - 5, y + 2); g.arc(x, y + 2, 5, Math.PI, 0); g.lineTo(x + 5, y + 7);
    g.stroke();
    g.fillRect(x - 8.5, y + 6, 17, 12);
  };

  const wire = (c: Curve, head = true) => {
    g.strokeStyle = GREY;
    g.lineWidth = 1;
    g.beginPath();
    g.moveTo(...c[0]);
    g.bezierCurveTo(...c[1], ...c[2], ...c[3]);
    if (head) {
      const [x, y] = c[3], a = Math.atan2(y - c[2][1], x - c[2][0]);
      g.moveTo(x - 6 * Math.cos(a - 0.6), y - 6 * Math.sin(a - 0.6));
      g.lineTo(x, y);
      g.lineTo(x - 6 * Math.cos(a + 0.6), y - 6 * Math.sin(a + 0.6));
    }
    g.stroke();
  };
  /** `n` dots, evenly spaced along a line. */
  const fly = (c: Curve, n: number, phase: number, mark: (p: Point, alpha: number) => void) => {
    for (let j = 0; j < n; j++) {
      const k = wrap(phase + j / n);
      mark(at(c, k), Math.min(k * 8, (1 - k) * 10));
    }
  };
  const request = (p: Point, alpha: number) => dot('#000', p, 3, alpha);
  const sealed = (p: Point, alpha: number) => dot(GREEN, p, 2.4, alpha);

  const inlets: Curve[] = SOURCES.map((s, i) => {
    const y = l.sourceY(i), ey = l.encoder[1] + (i - 4.5) * 4;
    return [[textEnd(s), y], [l.bend[0], y], [l.bend[1], ey], [l.encoder[0] - l.cubeSize * 0.866 - 1, ey]];
  });

  const outlets: Curve[] = DECISIONS.map((d, i) =>
    l.decisionLine(l.agent, l.decisionY(i), l.decisionX + textEnd(d)));

  const draw = (t: number) => {
    const width = canvas.clientWidth;
    if (!width) return; // the other layout is showing
    const ratio = window.devicePixelRatio || 1;
    const pw = Math.round(width * ratio), ph = Math.round((width * l.h / l.w) * ratio);
    if (canvas.width !== pw || canvas.height !== ph) { canvas.width = pw; canvas.height = ph; }
    g.setTransform(pw / l.w, 0, 0, pw / l.w, 0, 0);
    g.imageSmoothingQuality = 'high';
    g.clearRect(0, 0, l.w, l.h);

    g.globalAlpha = 0.55;
    inlets.forEach((c) => wire(c, false));
    g.globalAlpha = 1;

    // The store: a slowly turning sphere of records, far side first.
    const cos = Math.cos(t * 0.22), sin = Math.sin(t * 0.22);
    const turned = records.map((q) => ({ q, x: q.x * cos + q.z * sin, z: q.z * cos - q.x * sin }));
    [false, true].forEach((near) => turned.forEach(({ q, x, z }) => {
      if ((z > 0) !== near) return;
      dot(GREEN, [cx + x * R, cy + q.y * R],
        (near ? 1.3 + 1.5 * z : 1.1) * dotScale, near ? 0.45 + 0.55 * z : 0.22);
    }));

    inlets.forEach((c, i) => {
      for (let j = 0; j < 4; j++) {
        const k = wrap(t * 0.48 + j / 4 + i * 0.137);
        hollow(at(c, k), k * 8);
      }
    });

    // KeyShred encrypts everything on its way in, creating keys in the key storage or reusing them.
    l.encoded.forEach((c, n) => { wire(c, false); fly(c, 2, t * 0.6 + n * 0.31, sealed); });
    l.keyLines.forEach((c, n) => { wire(c); fly(c, 2, t * 0.3 + n * 0.25, key); });
    cube(l.encoder, l.cubeSize, ['#17191a', '#000', '#4a5257']);

    // The agent asks the store and sends out decisions.
    wire(l.agentLines.request);
    wire(l.agentLines.answer);
    fly(l.agentLines.request, 2, t * 0.6, request);
    fly(l.agentLines.answer, 4, t * 0.6, sealed);
    g.globalAlpha = 0.55;
    outlets.forEach((c) => wire(c, false));
    g.globalAlpha = 1;
    outlets.forEach((c, i) => {
      for (let j = 0; j < 2; j++) {
        const k = wrap(t * 0.5 + j / 2 + i * 0.137);
        ball(white, at(c, k), 4.5, (1 - k) * 10);
      }
    });
    cube(l.agent, l.cubeSize, [GREEN, '#005c3a', '#2f9a70']);

    // The user asks the store directly and gets keys from the key storage to open the answer.
    wire(l.userLines.request);
    wire(l.userLines.answer);
    wire(l.userKeys);
    fly(l.userLines.request, 2, t * 0.6 + 0.3, request);
    fly(l.userLines.answer, 4, t * 0.6, sealed);
    fly(l.userKeys, 1, t * 0.4, key);
    keyStorage(l.keys);
    person(l.user);
  };

  // One still frame for people who ask for less motion; redrawn only on resize.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const still = () => draw(3);
    still();
    window.addEventListener('resize', still);
    return () => window.removeEventListener('resize', still);
  }

  let frame = 0;
  const loop = (ms: number) => { draw(ms / 1000); frame = requestAnimationFrame(loop); };
  const seen = new IntersectionObserver(([e]) => {
    cancelAnimationFrame(frame);
    if (e.isIntersecting) frame = requestAnimationFrame(loop);
  });
  seen.observe(canvas);
  return () => { seen.disconnect(); cancelAnimationFrame(frame); };
}

const Scene: React.FC<{ layout: Layout; className: string }> = ({ layout: l, className }) => {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => startScene(canvas.current!, l), [l]);
  return (
    <div className={className}>
      <canvas ref={canvas} aria-hidden="true" />
      <svg viewBox={`0 0 ${l.w} ${l.h}`} role="img" aria-label={LABEL} fontFamily={SANS} fontSize="13" fill="#000">
        {SOURCES.map((s, i) => <text key={s} x="0" y={l.sourceY(i) + 4.5} fontWeight="500">{s}</text>)}
        {DECISIONS.map((d, i) => <text key={d} x={l.decisionX} y={l.decisionY(i) + 4.5} fontWeight="500">{d}</text>)}
        {l.labels.map((t) => (
          <text key={`${t.x}-${t.y}`} x={t.x} y={t.y} textAnchor={t.anchor} fontWeight={t.plain ? 400 : 700} fill={t.heading ? GREEN : undefined}>{t.text}</text>
        ))}
      </svg>
    </div>
  );
};

const DataFlowDiagram: React.FC = () => (
  <div className="flow-diagram">
    <Scene layout={WIDE} className="flow-wide" />
    <Scene layout={MID} className="flow-mid" />
    <Scene layout={NARROW} className="flow-narrow" />
  </div>
);

export default DataFlowDiagram;
