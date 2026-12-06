/*
 * Five tiny barefoot kids in sandos running along the ridge of the hero grass, two
 * of them flying patchwork kites: a childhood summer afternoon in the Philippines,
 * in pixels, with a little story.
 *
 *   - the leader and a friend fly kites and keep jogging, steady and happy
 *   - one kid gets tired and falls behind (slow, droopy, a sweat drop), then finds a
 *     second wind and runs to catch up
 *   - one kid trips, face-plants in a puff of dust, sits up crying, rubs their eyes,
 *     gets up and dashes to catch the others
 *   - one kid brakes, turns back, and waits, waving "come on!", then spots their
 *     friend ("!"), turns and runs on with them
 *
 * Nothing is a stored sprite. Each kid is a small skeleton (hip, torso, two arms and
 * two legs with knees and elbows, a big round head) rasterized every frame. Poses
 * are generated (run cycle, stand, wave, flail, sit) and blended, so falling,
 * sitting up and getting up are smooth. The sando and hair are cloth: they trail
 * left in the wind and ripple. A tiny deterministic simulation (cached per canvas
 * width) decides where every kid is and what they are doing at any moment, so the
 * whole show is a pure function of the clock: run, rest, repeat. y can be negative
 * (kites fly on the sky layer above the grass canvas); the caller routes those
 * pixels. Not drawn under reduced motion.
 */

const SPEED = 9; // cells per second: a slow jog
const PAUSE = 6; // seconds between shows
const CADENCE = 1.15; // full strides per second at SPEED
const DT = 1 / 30;
const MAX_T = 140;
const RAD = Math.PI / 180;

// Kite physics, in cells and seconds. The kite is a point mass on a string of fixed length. Air
// moves past it at (ambient wind + the kite's own motion); that apparent wind drags it downwind
// and, because of the kite's angle, lifts it. Gravity pulls it down, the string stops it going
// farther than its length. So it climbs as the runner speeds up or a gust comes, sags when they
// ease off, and lags behind every change instead of following a fixed curve.
const KITE_DRAG = 0.05;
const KITE_LIFT = 0.145;
const KITE_G = 11;
const KITE_FLOOR = -8; // the kite on the ground, relative to the runner's hand
const KITE_CEIL = 44;
/** Ambient wind toward the left, cells/s: a steady breeze with gusts and flutter. */
const wind = (t: number) => 2.6 + 1.4 * Math.sin(t * 0.9) + 0.9 * Math.sin(t * 2.3 + 1.3) + 0.5 * Math.sin(t * 5.1 + 0.4);

// Chibi proportions: a big head on a short body.
const TORSO = 3.1;
const THIGH = 1.9;
const SHANK = 2;
const UPPER = 1.5;
const FORE = 1.5;

/** 0xrrggbb scaled toward black, then to the little-endian ABGR word ImageData uses. */
function word(n: number, k = 1) {
  const r = Math.round(((n >> 16) & 255) * k);
  const g = Math.round(((n >> 8) & 255) * k);
  const b = Math.round((n & 255) * k);
  return ((255 << 24) | (b << 16) | (g << 8) | r) >>> 0;
}

type Style = "short" | "ponytail" | "bowl" | "curly";
type Look = { hair: number; skin: number; top: number; shorts: number; style: Style; accent?: number; glasses?: boolean };
const LOOKS: Look[] = [
  { hair: 0x1f1a17, skin: 0xc68642, top: 0xe9d27a, shorts: 0x2f4468, style: "short" }, // kite flyer, yellow sando
  { hair: 0x1f1a17, skin: 0xd49a62, top: 0xe3a3a0, shorts: 0x8a2f3d, style: "ponytail", accent: 0xd9483b }, // the waiter
  { hair: 0x2a211c, skin: 0xb07a4a, top: 0x9cc3d9, shorts: 0x6b4a3a, style: "bowl" }, // second kite flyer
  { hair: 0x3a2a22, skin: 0xc68642, top: 0xf0e6c8, shorts: 0x3b5a45, style: "curly" }, // the tired one
  { hair: 0x5a3a24, skin: 0xe0a878, top: 0xa8d5b5, shorts: 0x3a3a4a, style: "short", glasses: true }, // the one who falls
];
const EYE = word(0x1b1613);
const BLUSH = word(0xe9967a);
const FRAME = word(0x3f78c4); // blue rims: a dark frame next to the dark eyes read as a mask
const TEAR = word(0x6cb4e8);
const SWEAT = word(0x9ad0ee);
const DUST = word(0xe6dcc0);
const ALERT = word(0xd9483b);

const PANELS = [
  [0xd9483b, 0xf2c94c, 0x3f9d6a, 0x3f78c4],
  [0x3f78c4, 0xd9483b, 0xf2c94c, 0x3f9d6a],
].map((set) => set.map((c) => word(c)));
const SPINE = word(0xb98a4a);
const TAIL = [0xd9483b, 0xf2c94c, 0x3f9d6a, 0x3f78c4].map((c) => word(c));
const STRING = word(0x8b7e74);

type Flyer = { kid: number; length: number; panels: number; phase: number };
const FLYERS: Flyer[] = [
  { kid: 0, length: 54, panels: 0, phase: 0 },
  { kid: 2, length: 38, panels: 1, phase: 2.1 },
];
const RIDGE = [2, 4, 3, 6, 1]; // how far below the crest line each one's feet land, so they are not in a row

export type KidsFrame = {
  t: number; // seconds
  cols: number;
  rows: number;
  edge: Float32Array; // crest row per column
  rise: number; // the grass is still rising: shift everything down by this many rows
  put: (x: number, y: number, word: number) => void; // y < 0 is the sky layer above the canvas
};

/* ---------- who is where, doing what ---------- */

const MODES = ["run", "tired", "brake", "wait", "turn", "stumble", "fall", "lie", "sit", "getup", "dash"] as const;
type Mode = (typeof MODES)[number];
type Traj = {
  endT: number;
  x: Float32Array[];
  v: Float32Array[];
  ph: Float32Array[];
  mt: Float32Array[];
  mode: Uint8Array[];
  face: Int8Array[];
  // per flyer: kite position and velocity relative to the runner's hand (y up)
  kx: Float32Array[];
  ky: Float32Array[];
  kvx: Float32Array[];
  kvy: Float32Array[];
};
type Kid = { x: number; v: number; vt: number; ph: number; mode: Mode; mt: number; face: 1 | -1; hurry: number; flag: boolean };

const RUNNING: Mode[] = ["run", "tired", "brake", "dash", "stumble"];

type KiteBody = { x: number; y: number; vx: number; vy: number };

/**
 * Advances a kite by dt seconds. The hand moves from hx0 to hx1 over the step (x only; the kite's y is
 * relative to the hand, up positive). `ambient(t)` is the wind toward the left, cells/s.
 */
function stepKite(kt: KiteBody, hx0: number, hx1: number, length: number, t: number, dt: number, n: number, ambient: (t: number) => number) {
  const N = Math.max(1, Math.ceil(dt * 90));
  const h = dt / N;
  for (let q = 0; q < N; q++) {
    const tt = t + q * h;
    const hx = hx0 + ((hx1 - hx0) * (q + 1)) / N;
    const wx = -ambient(tt) - kt.vx; // apparent wind on the kite
    const wy = -kt.vy;
    const sp = Math.hypot(wx, wy) + 0.001;
    const sgn = wx < 0 ? 1 : -1;
    let ax = KITE_DRAG * sp * wx + KITE_LIFT * sp * wy * sgn + 2 * Math.sin(tt * 2.3 + n * 1.7);
    let ay = KITE_DRAG * sp * wy - KITE_LIFT * sp * wx * sgn - KITE_G + 3 * Math.sin(tt * 3.1 + n * 2.9);
    ax -= 0.4 * kt.vx;
    ay -= 0.4 * kt.vy;
    const px = kt.x;
    const py = kt.y;
    kt.vx += ax * h;
    kt.vy += ay * h;
    kt.x += kt.vx * h;
    kt.y += kt.vy * h;
    // the string: never farther than its length from the hand (position-based, velocity follows)
    const dx = kt.x - hx;
    const d = Math.hypot(dx, kt.y);
    if (d > length) {
      kt.x = hx + (dx * length) / d;
      kt.y = (kt.y * length) / d;
      kt.vx = (kt.x - px) / h;
      kt.vy = (kt.y - py) / h;
    }
    if (kt.y < KITE_FLOOR) {
      kt.y = KITE_FLOOR;
      if (kt.vy < 0) kt.vy = 0;
      kt.vx *= 0.92;
    }
    if (kt.y > KITE_CEIL) {
      kt.y = KITE_CEIL;
      if (kt.vy > 0) kt.vy = 0;
    }
  }
}

function simulate(cols: number): Traj {
  const end = cols + 16;
  const offs = [0, -12, -22, -33, -44];
  const ph0 = [0, 1.9, 4.1, 2.7, 5];
  const kids: Kid[] = offs.map((o, i) => ({ x: -4 + o, v: SPEED, vt: SPEED, ph: ph0[i], mode: "run", mt: 0, face: 1, hurry: -99, flag: false }));
  const [k0, k1, k2, k3, k4] = kids;
  // each kite starts on the ground behind its runner
  const kites = FLYERS.map((fl) => ({ x: kids[fl.kid].x - 1 - fl.length * 0.92, y: KITE_FLOOR + 1, vx: SPEED, vy: 0 }));
  k3.mode = "tired";
  k3.v = k3.vt = 6.2;

  const steps = Math.ceil(MAX_T / DT);
  const traj: Traj = {
    endT: MAX_T,
    x: kids.map(() => new Float32Array(steps)),
    v: kids.map(() => new Float32Array(steps)),
    ph: kids.map(() => new Float32Array(steps)),
    mt: kids.map(() => new Float32Array(steps)),
    mode: kids.map(() => new Uint8Array(steps)),
    face: kids.map(() => new Int8Array(steps)),
    kx: FLYERS.map(() => new Float32Array(steps)),
    ky: FLYERS.map(() => new Float32Array(steps)),
    kvx: FLYERS.map(() => new Float32Array(steps)),
    kvy: FLYERS.map(() => new Float32Array(steps)),
  };

  for (let i = 0; i < steps; i++) {
    const t = i * DT;
    kids.forEach((k, n) => {
      traj.x[n][i] = k.x;
      traj.v[n][i] = k.v;
      traj.ph[n][i] = k.ph;
      traj.mt[n][i] = k.mt;
      traj.mode[n][i] = MODES.indexOf(k.mode);
      traj.face[n][i] = k.face;
    });
    FLYERS.forEach((fl, n) => {
      const k = kites[n];
      traj.kx[n][i] = k.x - (kids[fl.kid].x - 1);
      traj.ky[n][i] = k.y;
      traj.kvx[n][i] = k.vx;
      traj.kvy[n][i] = k.vy;
    });
    // the show ends once the kids are gone and the kites (and their tails) have followed them out
    if (kids.every((k) => k.x > end) && kites.every((k) => k.x > cols + 30)) {
      traj.endT = i * DT;
      break;
    }

    const lead = SPEED * t - 4;
    const go = (k: Kid, mode: Mode) => {
      k.mode = mode;
      k.mt = 0;
    };

    // the two kite flyers jog a touch unevenly, which the kites feel
    k0.vt = SPEED * (1 + 0.07 * Math.sin(t * 0.8));
    k2.vt = SPEED * (1 + 0.07 * Math.sin(t * 0.7 + 2.1));

    // the tired one: slow and droopy, then a second wind
    const is = (k: Kid, m: Mode) => k.mode === m; // a call, so TypeScript does not narrow mode across the go() calls
    if (is(k3, "tired") && t >= 16) {
      go(k3, "run");
      k3.vt = 13;
    }
    if (is(k3, "run") && k3.vt > SPEED && k3.x >= lead - 30) k3.vt = SPEED;

    // the one who trips
    switch (k4.mode) {
      case "run":
        if (t >= 7.5 && !k4.flag) {
          k4.flag = true;
          go(k4, "stumble");
        }
        if (k4.hurry > 0 && t - k4.hurry > 5) k4.vt = SPEED;
        break;
      case "stumble":
        k4.v = 9 - 4 * Math.min(1, k4.mt / 0.45);
        if (k4.mt >= 0.45) go(k4, "fall");
        break;
      case "fall":
        k4.v = 5 - 3.5 * Math.min(1, k4.mt / 0.35);
        if (k4.mt >= 0.35) go(k4, "lie");
        break;
      case "lie":
        k4.v = 1.5 * (1 - Math.min(1, k4.mt / 0.5));
        if (k4.mt >= 0.6) {
          go(k4, "sit");
          k4.v = 0;
        }
        break;
      case "sit":
        k4.v = 0;
        if (k4.mt >= 3.2) go(k4, "getup");
        break;
      case "getup":
        k4.v = 0;
        if (k4.mt >= 0.6) {
          go(k4, "dash");
          k4.vt = 14.5;
        }
        break;
      case "dash":
        if (k1.mode === "turn" || (k1.mode === "run" && k1.flag)) {
          go(k4, "run");
          k4.vt = 11;
          k4.hurry = t;
        }
        break;
      default:
    }

    // the one who waits
    switch (k1.mode) {
      case "run":
        if (t >= 9.4 && !k1.flag) {
          k1.flag = true;
          go(k1, "brake");
          k1.vt = 0;
        }
        if (k1.hurry > 0 && t - k1.hurry > 5) k1.vt = SPEED;
        break;
      case "brake":
        if (k1.v < 0.4) {
          go(k1, "wait");
          k1.face = -1;
          k1.v = 0;
        }
        break;
      case "wait":
        if ((k4.mode === "dash" && k4.x >= k1.x - 11) || k4.mode === "run") {
          go(k1, "turn");
          k1.face = 1;
        }
        break;
      case "turn":
        if (k1.mt >= 0.45) {
          go(k1, "run");
          k1.vt = 11;
          k1.hurry = t;
        }
        break;
      default:
    }

    for (const k of kids) {
      k.mt += DT;
      const free: Mode[] = ["stumble", "fall", "lie", "sit", "getup"];
      if (!free.includes(k.mode)) k.v += (k.vt - k.v) * Math.min(1, 5 * DT);
      if (k.mode === "wait" || k.mode === "turn") k.v = 0;
      if (RUNNING.includes(k.mode)) k.ph += 2 * Math.PI * CADENCE * (k.v / SPEED) * DT;
      k.x += k.v * DT;
    }

    FLYERS.forEach((fl, n) => {
      const kid = kids[fl.kid];
      const H1 = kid.x - 1;
      stepKite(kites[n], H1 - kid.v * DT, H1, fl.length, t, DT, n, wind);
    });
  }
  return traj;
}

let cache: { cols: number; traj: Traj } | null = null;
function trajectory(cols: number) {
  if (!cache || cache.cols !== cols) cache = { cols, traj: simulate(cols) };
  return cache.traj;
}

/* ---------- skeletons and poses ---------- */

type Pt = { x: number; y: number };
type Leg = { knee: Pt; foot: Pt };
type Arm = { elbow: Pt; hand: Pt };
type Pose = { neck: Pt; shoulder: Pt; headC: Pt; legN: Leg; legF: Leg; armN: Arm; armF: Arm };

const dir = (deg: number, len: number): Pt => ({ x: Math.sin(deg * RAD) * len, y: Math.cos(deg * RAD) * len });
const add = (a: Pt, b: Pt): Pt => ({ x: a.x + b.x, y: a.y + b.y });
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const lerpPt = (a: Pt, b: Pt, u: number): Pt => ({ x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u) });
const ease = (n: number) => n * n * (3 - 2 * n);
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

function mapPose(p: Pose, fn: (q: Pt) => Pt): Pose {
  return {
    neck: fn(p.neck),
    shoulder: fn(p.shoulder),
    headC: fn(p.headC),
    legN: { knee: fn(p.legN.knee), foot: fn(p.legN.foot) },
    legF: { knee: fn(p.legF.knee), foot: fn(p.legF.foot) },
    armN: { elbow: fn(p.armN.elbow), hand: fn(p.armN.hand) },
    armF: { elbow: fn(p.armF.elbow), hand: fn(p.armF.hand) },
  };
}
function blend(a: Pose, b: Pose, u: number): Pose {
  const pick = (get: (p: Pose) => Pt) => lerpPt(get(a), get(b), u);
  return {
    neck: pick((p) => p.neck),
    shoulder: pick((p) => p.shoulder),
    headC: pick((p) => p.headC),
    legN: { knee: pick((p) => p.legN.knee), foot: pick((p) => p.legN.foot) },
    legF: { knee: pick((p) => p.legF.knee), foot: pick((p) => p.legF.foot) },
    armN: { elbow: pick((p) => p.armN.elbow), hand: pick((p) => p.armN.hand) },
    armF: { elbow: pick((p) => p.armF.elbow), hand: pick((p) => p.armF.hand) },
  };
}
/** Rotate about the hip so "up" swings toward +x (a forward tip over). */
function rotateForward(p: Pose, deg: number): Pose {
  const c = Math.cos(deg * RAD);
  const s = Math.sin(deg * RAD);
  return mapPose(p, (q) => ({ x: q.x * c - q.y * s, y: q.x * s + q.y * c }));
}

type RunOpts = { phi: number; lean: number; legAmp: number; armAmp: number; hold: boolean; tired: boolean; t: number; armsUp?: boolean };
function runPose(o: RunOpts): Pose {
  const neck = dir(180 - o.lean, TORSO);
  const shoulder = add(neck, { x: -0.3, y: 0.5 });
  const headC = add(neck, { x: 0.9 + o.lean * 0.02, y: -1.8 });
  const leg = (ph: number): Leg => {
    const th = o.legAmp * Math.sin(ph);
    const flex = 18 + (o.tired ? 28 : 58) * Math.pow(Math.max(0, Math.cos(ph)), 1.3);
    const knee = dir(th, THIGH);
    return { knee, foot: add(knee, dir(th - flex, SHANK)) };
  };
  const arm = (sw: number): Arm => {
    const up = o.armsUp ? 168 + 8 * sw : -o.armAmp * sw;
    const elbow = add(shoulder, dir(up, UPPER));
    return { elbow, hand: add(elbow, dir(o.armsUp ? up + 6 : up + 85, FORE)) };
  };
  const sinP = Math.sin(o.phi);
  let armN = arm(sinP);
  if (o.hold) {
    const wob = Math.sin(o.t * 3) * 0.5;
    armN = { elbow: add(shoulder, { x: -0.7, y: -1.2 }), hand: add(shoulder, { x: -1.3 + wob * 0.3, y: -2.9 + wob }) };
  }
  return { neck, shoulder, headC, legN: leg(o.phi), legF: leg(o.phi + Math.PI), armN, armF: arm(-sinP) };
}

function standPose(t: number, wave: boolean): Pose {
  const bob = Math.sin(t * 3) * 0.2;
  const neck = { x: 0.3, y: -TORSO + bob };
  const shoulder = add(neck, { x: -0.3, y: 0.45 });
  const headC = add(neck, { x: 0.9, y: -1.8 });
  const legN = { knee: dir(6, THIGH), foot: add(dir(6, THIGH), dir(2, SHANK)) };
  const legF = { knee: dir(-6, THIGH), foot: add(dir(-6, THIGH), dir(-2, SHANK)) };
  const down = (up: number, fore: number): Arm => {
    const elbow = add(shoulder, dir(up, UPPER));
    return { elbow, hand: add(elbow, dir(fore, FORE)) };
  };
  const armN = wave
    ? (() => {
        // a big head leaves no room above the shoulder, so she beckons forward: "come on!"
        const up = 70 + 30 * Math.sin(t * 9);
        const elbow = add(shoulder, dir(up, UPPER));
        return { elbow, hand: add(elbow, dir(up + 40, FORE)) };
      })()
    : down(-6, 8);
  return { neck, shoulder, headC, legN, legF, armN, armF: down(-12, 6) };
}

function sitPose(t: number): Pose {
  const sniff = Math.sin(t * 9) * 0.25;
  const neck = dir(180 + 6, TORSO);
  neck.y += sniff * 0.4;
  const shoulder = add(neck, { x: -0.3, y: 0.5 });
  const headC = add(neck, { x: 0.7, y: -1.8 });
  const rub = Math.sin(t * 8) * 0.4;
  return {
    neck,
    shoulder,
    headC,
    legN: { knee: { x: 1.9, y: 0.3 }, foot: { x: 3.8, y: 0.1 } },
    legF: { knee: { x: 1.8, y: -0.5 }, foot: { x: 3.6, y: -0.4 } },
    armN: { elbow: add(shoulder, { x: 1.4, y: 0.8 }), hand: add(neck, { x: 2.1 + rub * 0.3, y: -1.6 + rub }) },
    armF: { elbow: add(shoulder, { x: -0.4, y: 1.4 }), hand: { x: -1.2, y: 0.6 } },
  };
}

/* ---------- drawing ---------- */

type KidView = {
  look: Look;
  face: 1 | -1;
  t: number;
  offset: number; // phase offset so ripples are not in lockstep
  wind: number; // how hard the cloth streams
  lift: number;
  tear: boolean;
  sweat: boolean;
  alert: boolean;
  dust: number; // seconds since the fall, or -1
};

function drawKid(f: KidsFrame, x: number, ground: number, pose: Pose, v: KidView): Pt {
  const { look } = v;
  const skin = word(look.skin);
  const skinFar = word(look.skin, 0.8);
  const top = word(look.top);
  const topShade = word(look.top, 0.86);
  const shorts = word(look.shorts);
  const hair = word(look.hair);
  const hip: Pt = { x: 0, y: 0 };

  // where the torso points (neck to hip), to find the ground
  const dx = hip.x - pose.neck.x;
  const dy = hip.y - pose.neck.y;
  const dl = Math.hypot(dx, dy) || 1;
  const ux = dx / dl;
  const uy = dy / dl;
  let lowest = Math.max(pose.legN.foot.y, pose.legF.foot.y, hip.y + 1.6 * uy);
  const flat = Math.abs(uy) < 0.7;
  if (flat) lowest = Math.max(lowest, pose.neck.y + 1.5, 1.5);
  const oy = ground - lowest - v.lift;
  const W = (px: number, py: number) => ({ X: Math.round(x + px * v.face), Y: Math.round(oy + py) });
  const put = (X: number, Y: number, c: number) => f.put(X, Y + f.rise, c);
  const XY = (px: number, py: number, c: number) => {
    const w = W(px, py);
    put(w.X, w.Y, c);
  };

  const limb = (a: Pt, b: Pt, thick: boolean, c: number) => {
    const steps = Math.max(1, Math.ceil(Math.max(Math.abs(b.x - a.x), Math.abs(b.y - a.y)) * 2));
    const vertical = Math.abs(b.y - a.y) >= Math.abs(b.x - a.x);
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const px = a.x + (b.x - a.x) * u;
      const py = a.y + (b.y - a.y) * u;
      XY(px, py, c);
      if (thick) XY(px + (vertical ? 1 : 0), py + (vertical ? 0 : 1), c);
    }
  };
  const leg = (l: Leg, c: number) => {
    limb(hip, l.knee, true, c);
    limb(l.knee, l.foot, true, c);
    XY(l.foot.x + 1, l.foot.y, c);
  };
  const arm = (a: Arm, c: number) => {
    limb(pose.shoulder, a.elbow, false, c);
    limb(a.elbow, a.hand, false, c);
  };

  arm(pose.armF, skinFar);
  leg(pose.legF, skinFar);

  // sando: a four-wide band from the neck to the hip, the back edge streaming left in the wind
  const cloth = new Map<number, { minX: number; k: number; n: number }>();
  const band = (a: Pt, b: Pt, w: number, c: number, record: boolean) => {
    const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    const ax = (b.x - a.x) / len;
    const ay = (b.y - a.y) / len;
    const steps = Math.ceil(len * 2) + 1;
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      for (let o = -(w - 1) / 2; o <= (w - 1) / 2; o += 1) {
        const w2 = W(a.x + ax * len * u - ay * o, a.y + ay * len * u + ax * o);
        put(w2.X, w2.Y, c);
        if (record) {
          const e = cloth.get(w2.Y);
          if (!e) cloth.set(w2.Y, { minX: w2.X, k: u, n: 1 });
          else {
            e.minX = Math.min(e.minX, w2.X);
            e.k += u;
            e.n += 1;
          }
        }
      }
    }
  };
  const top0 = add(pose.neck, { x: ux * 0.2, y: uy * 0.2 });
  band(top0, add(hip, { x: ux * 0.4, y: uy * 0.4 }), 4, top, true);
  cloth.forEach((e, Y) => {
    const k = e.k / e.n;
    const ripple = Math.sin(v.t * 11 + Y * 1.5 + v.offset) * 0.45 + 0.55;
    const trail = Math.round(k * 2.4 * ripple * v.wind + (k > 0.85 ? 0.6 * ripple * v.wind : 0));
    for (let n = 1; n <= trail; n++) put(e.minX - n, Y, n === trail ? topShade : top);
  });
  // shorts, with a flick at the back
  band(add(hip, { x: -ux * 0.4, y: -uy * 0.4 }), add(hip, { x: ux * 1.5, y: uy * 1.5 }), 4, shorts, false);
  if (Math.sin(v.t * 9 + v.offset) * v.wind > 0.2) {
    const w = W(-1.9, 1.6);
    put(w.X - 1, w.Y, shorts);
  }

  leg(pose.legN, skin);

  // head: seven wide, six tall, a big round chibi head; face to the right (mirrored for facing left)
  const lying = Math.abs(pose.neck.y - hip.y) < 1.9;
  const base = ["_HHHH_", "HHHHHH", "HHssEs", "HssBEs", "_ssss_"];
  if (look.style === "bowl") base[2] = "HHHHEs";
  if (look.style === "curly") base[0] = "HHHHHH";
  const hxTL = pose.headC.x - 3;
  const hyTL = pose.headC.y - 2.5;
  const head = (cx: number, cy: number, c: number) => {
    // cx 0..5, cy 0..4 in the upright, face-right frame; XY mirrors for face = -1
    const px = lying ? 4 - cy : cx; // 90 degrees clockwise when face down
    const py = lying ? cx : cy;
    XY(hxTL + px, hyTL + py, c);
  };
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 6; c++) {
      const ch = base[r][c];
      if (ch === "_") continue;
      head(c, r, ch === "H" ? hair : ch === "E" ? EYE : ch === "B" ? BLUSH : skin);
    }
  }
  if (look.glasses) for (const [c, r] of [[3, 2], [3, 3], [5, 2], [5, 3], [4, 4]]) head(c, r, FRAME);
  if (look.style === "curly") for (const c of [1, 2, 3, 4]) head(c, -1, hair);
  if (look.style === "short") head(2, -1, hair); // cowlick
  // blown-back hair, each strand attached to the last; the ponytail is longer, droops and swings
  {
    let sy = 2;
    const tail = look.style === "ponytail";
    const strands = tail ? 6 : 2;
    for (let s = 0; s < strands; s++) {
      const want = 2 + (tail ? Math.floor(s * 0.5) : 0) + Math.round(Math.sin(v.t * 7 + s * 0.9 + v.offset) * (0.3 + s * 0.2) * v.wind);
      sy += Math.max(-1, Math.min(1, want - sy));
      // anchored at the back of the head, whichever way the kid faces
      const back = W(hxTL, hyTL + sy);
      put(back.X - v.face * (1 + s), back.Y, s === 0 && look.accent ? word(look.accent) : hair);
      if (tail && s > 0 && s < strands - 1) put(back.X - v.face * (1 + s), back.Y + 1, hair);
    }
  }

  // little extras that make it cute
  const headTop = W(pose.headC.x, pose.headC.y - 2.5);
  if (v.tear) {
    const k = Math.floor(v.t * 6) % 3;
    const w = W(pose.headC.x + 1.3, pose.headC.y + 1.2);
    put(w.X, w.Y + 1 + k, TEAR);
    put(w.X - 1, w.Y + ((k + 1) % 3) + 1, TEAR);
  }
  if (v.sweat) {
    const k = Math.floor(v.t * 4) % 3;
    const w = W(pose.headC.x - 3, pose.headC.y - 1.6);
    put(w.X, w.Y + k, SWEAT);
  }
  if (v.alert) {
    for (let k = 0; k < 3; k++) put(headTop.X, headTop.Y - 5 + k, ALERT);
    put(headTop.X, headTop.Y - 1, ALERT);
  }
  if (v.dust >= 0 && v.dust < 1.3) {
    const r = Math.min(3.4, v.dust * 7);
    for (let a = 0; a < 6; a++) {
      const ang = (a / 5) * Math.PI;
      const w = W(1 + Math.cos(ang) * r * 1.5, lowest - 0.6 - Math.abs(Math.sin(ang)) * r * 0.8);
      if (v.dust < 0.9 || a % 2 === 0) put(w.X, w.Y, DUST);
    }
  }

  arm(pose.armN, skin);
  const hand = W(pose.armN.hand.x, pose.armN.hand.y);
  return { x: hand.X, y: hand.Y };
}

type KiteState = { x: number; y: number; vx: number; vy: number };

function kite(f: KidsFrame, tau: number, hand: Pt, fl: Flyer, k: KiteState, anchor: Pt, amb: number) {
  const cx = anchor.x + k.x;
  const cy = anchor.y - k.y;

  // the apparent wind the kite is flying in (y up), which sets how its tail streams
  const wx = -amb - k.vx;
  const wy = -k.vy;
  const sp = Math.hypot(wx, wy) + 0.01;

  // it leans along its string, and rocks a little with the gusts
  const stringAngle = Math.atan2(cx - hand.x, hand.y - cy); // from vertical, negative = leaning left
  const tilt = 0.45 * stringAngle + (0.09 * Math.sin(tau * 2.7 + fl.phase) + 0.012 * k.vy) * Math.min(1.4, sp / 11);
  const cos = Math.cos(tilt);
  const sin = Math.sin(tilt);

  // string: hand to the kite's belly; slack (kite close to the end of its string) sags more
  const belly = { x: cx - sin * 0.5, y: cy + cos * 0.5 };
  const slack = Math.max(0, fl.length - Math.hypot(k.x, k.y));
  const sag = 0.7 + slack * 0.7 + Math.sin(tau * 1.7 + fl.phase) * 0.3;
  const ctrl = { x: (hand.x + belly.x) / 2, y: (hand.y + belly.y) / 2 + sag };
  for (let i = 0; i <= 90; i++) {
    const u = i / 90;
    const x = (1 - u) * (1 - u) * hand.x + 2 * (1 - u) * u * ctrl.x + u * u * belly.x;
    const y = (1 - u) * (1 - u) * hand.y + 2 * (1 - u) * u * ctrl.y + u * u * belly.y;
    f.put(Math.round(x), Math.round(y) + f.rise, STRING);
  }

  // the diamond, rotated: sample each world cell back into the kite's own frame
  const set = PANELS[fl.panels];
  for (let Y = Math.floor(cy - 9); Y <= Math.ceil(cy + 9); Y++) {
    for (let X = Math.floor(cx - 9); X <= Math.ceil(cx + 9); X++) {
      const dx = X - cx;
      const dy = Y - cy;
      const u = dx * cos + dy * sin;
      const v = -dx * sin + dy * cos;
      const hw = v <= -1.9 ? (4.1 * (v + 6.2)) / 4.3 : (4.1 * (6.2 - v)) / 8.1;
      if (v < -6.2 || v > 6.2 || Math.abs(u) > hw) continue;
      const spine = Math.abs(u) < 0.55 || Math.abs(v + 1.9) < 0.55;
      f.put(X, Y + f.rise, spine ? SPINE : set[(v < -1.9 ? 0 : 2) + (u < 0 ? 0 : 1)]);
    }
  }

  // ribbon tail: leaves the bottom tip and streams along the apparent wind, drooping more when the
  // wind drops, waving faster when it blows harder
  const tip = { x: cx - sin * 6.2, y: cy + cos * 6.2 };
  const base = Math.atan2(-wy, wx) + Math.sin(tau * 0.9 + fl.phase) * 0.1;
  const droop = Math.min(0.03, Math.max(0.004, 0.011 * Math.pow(11.6 / sp, 2)));
  const flutter = 2.2 + sp * 0.12;
  for (let n = 1; n <= 20; n++) {
    const amp = Math.min(2.4, 0.3 + n * 0.12);
    const wave = Math.sin(tau * flutter + fl.phase + n * 0.55) * amp;
    const along = n * 0.95;
    const px = tip.x + Math.cos(base) * along - Math.sin(base) * wave;
    const py = tip.y + Math.sin(base) * along + Math.cos(base) * wave + n * n * droop;
    f.put(Math.round(px), Math.round(py) + f.rise, TAIL[Math.floor(n / 2) % 4]);
  }
}

export function drawKids(f: KidsFrame) {
  const traj = trajectory(f.cols);
  const period = traj.endT + PAUSE;
  const tau = f.t % period;
  if (tau >= traj.endT) return; // resting
  const i0 = Math.min(Math.floor(tau / DT), traj.x[0].length - 2);
  const frac = tau / DT - i0;
  const at = (arr: Float32Array) => arr[i0] + (arr[i0 + 1] - arr[i0]) * frac;

  type Item = { n: number; x: number; ground: number };
  const items: Item[] = [];
  for (let n = 0; n < 5; n++) {
    const x = at(traj.x[n]);
    if (x < -12 || x > f.cols + 12) continue;
    const cx = Math.min(f.cols - 1, Math.max(0, Math.round(x)));
    items.push({ n, x: Math.round(x), ground: Math.round(f.edge[cx]) + RIDGE[n] });
  }
  items.sort((a, b) => RIDGE[a.n] - RIDGE[b.n]); // farthest back first

  const hands: (Pt | null)[] = [null, null, null, null, null];
  for (const it of items) {
    const n = it.n;
    const mode = MODES[traj.mode[n][i0]];
    const mt = traj.mt[n][i0];
    const v = traj.v[n][i0];
    const ph = traj.ph[n][i0];
    const face = (traj.face[n][i0] >= 0 ? 1 : -1) as 1 | -1;
    const hold = FLYERS.some((fl) => fl.kid === n);
    const sc = clamp01(v / SPEED) * 1;
    const fast = Math.min(1.7, v / SPEED);
    let pose: Pose;
    let lift = 0;
    let tear = false;
    let sweat = false;
    let alert = false;
    let dust = -1;
    switch (mode) {
      case "wait":
        pose = standPose(f.t, true);
        lift = Math.max(0, Math.sin(f.t * 6)) * 0.8;
        break;
      case "turn":
        pose = standPose(f.t, false);
        lift = Math.max(0, 1 - mt / 0.2) * 1.2;
        alert = true;
        break;
      case "stumble": {
        const u = clamp01(mt / 0.45);
        pose = runPose({ phi: ph, lean: lerp(14, 40, u), legAmp: 44, armAmp: 70, hold: false, tired: false, t: f.t });
        break;
      }
      case "fall": {
        const u = ease(clamp01(mt / 0.35));
        pose = rotateForward(runPose({ phi: 1.2, lean: 8, legAmp: 30, armAmp: 0, hold: false, tired: false, t: f.t, armsUp: true }), lerp(35, 90, u));
        dust = mt;
        break;
      }
      case "lie":
        pose = rotateForward(runPose({ phi: 1.2, lean: 8, legAmp: 30, armAmp: 0, hold: false, tired: false, t: f.t, armsUp: true }), 90);
        dust = 0.35 + mt;
        break;
      case "sit": {
        const lie = rotateForward(runPose({ phi: 1.2, lean: 8, legAmp: 30, armAmp: 0, hold: false, tired: false, t: f.t, armsUp: true }), 90);
        pose = blend(lie, sitPose(f.t), ease(clamp01(mt / 0.7)));
        tear = mt > 0.5;
        dust = 0.95 + mt;
        break;
      }
      case "getup":
        pose = blend(sitPose(f.t), standPose(f.t, false), ease(clamp01(mt / 0.6)));
        lift = mt > 0.45 ? 0.5 : 0;
        break;
      default: {
        // run, tired, brake, dash
        const tired = mode === "tired";
        const s = tired ? 0.6 : Math.max(0.25, sc);
        pose = runPose({
          phi: ph,
          lean: tired ? 5 : 6 + 7 * s + (mode === "dash" ? 6 * (fast - 1) : 0),
          legAmp: tired ? 24 : 14 + 20 * s + (mode === "dash" ? 10 * (fast - 1) : 0),
          armAmp: tired ? 18 : 16 + 22 * s + (mode === "dash" ? 14 * (fast - 1) : 0),
          hold: hold && !tired,
          tired,
          t: f.t,
        });
        lift = tired ? 0.3 * Math.max(0, -Math.cos(2 * ph)) : Math.max(0, -Math.cos(2 * ph)) * (0.4 + 0.5 * s);
        sweat = tired;
      }
    }
    const wind = Math.min(1.3, 0.4 + 0.6 * (v / SPEED));
    hands[n] = drawKid(f, it.x, it.ground, pose, { look: LOOKS[n], face, t: f.t, offset: n * 1.7, wind, lift, tear, sweat, alert, dust });
  }

  // kites last, over everything; they stay up after their runner has left the screen
  FLYERS.forEach((fl, n) => {
    const x = at(traj.x[fl.kid]);
    const cxi = Math.min(f.cols - 1, Math.max(0, Math.round(x)));
    const ground = Math.round(f.edge[cxi]) + RIDGE[fl.kid];
    const anchor = { x: Math.round(x) - 1, y: ground - 9 };
    const state = { x: at(traj.kx[n]), y: at(traj.ky[n]), vx: at(traj.kvx[n]), vy: at(traj.kvy[n]) };
    kite(f, tau, hands[fl.kid] ?? anchor, fl, state, anchor, wind(tau));
  });
}

/* ---------- perched on the headline ---------- */

/*
 * When the hero scene lands on its second headline (hero-perch.tsx measures it), the kids are up
 * there: three sit on top of letters with their legs dangling and swinging, and the two kite flyers
 * stand on the green square holding their kites. The kites are the same simulation as the running
 * ones, stepped live, but nobody is running, so the breeze alone has to hold them up.
 */

export type Seat = {
  kid: number; // index into LOOKS
  x: number; // cells, center of the kid
  y: number; // cells, the surface they sit or stand on
  face: 1 | -1;
  kind: "sit" | "kite";
};
export type PerchFrame = {
  t: number; // seconds
  cols: number;
  rows: number;
  show: number; // 0 (not there) to 1 (settled); they drop in on the way
  seats: Seat[];
  put: (x: number, y: number, word: number) => void;
};

/** A steadier breeze than the running kites feel, strong enough to hold a kite up on its own. */
const perchWind = (t: number) => 17 + 2.4 * Math.sin(t * 0.9) + 1.4 * Math.sin(t * 2.3 + 1.3) + 0.8 * Math.sin(t * 5.1 + 0.4);
const NO_EDGE = new Float32Array(0);
const perch: { last: number; kites: KiteBody[] } = { last: -1, kites: [] };

function perchPose(t: number, ph: number): Pose {
  const sway = Math.sin(t * 1.3 + ph) * 0.15;
  const neck = { x: 0.2 + sway, y: -TORSO };
  const shoulder = add(neck, { x: -0.3, y: 0.45 });
  const headC = add(neck, { x: 0.9, y: -1.8 });
  const swing = 24 * Math.sin(t * 3.1 + ph);
  const leg = (s: number): Leg => {
    const knee = dir(88, THIGH); // the thigh lies along the edge
    return { knee, foot: add(knee, dir(10 + s, SHANK)) }; // the shin hangs and kicks
  };
  const rest = (a: number): Arm => {
    const elbow = add(shoulder, dir(a, UPPER));
    return { elbow, hand: add(elbow, dir(a + 55, FORE)) };
  };
  return { neck, shoulder, headC, legN: leg(swing), legF: leg(-swing), armN: rest(24), armF: rest(10) };
}

/** Standing with one arm up toward the kite; `fwd` = the kite is in front of the kid (they face it). */
function holdPose(t: number, fwd: boolean): Pose {
  const base = standPose(t, false);
  const wob = Math.sin(t * 3) * 0.4;
  const sg = fwd ? 1 : -1;
  return { ...base, armN: { elbow: add(base.shoulder, { x: 0.7 * sg, y: -1.2 }), hand: add(base.shoulder, { x: (1.3 - wob * 0.3) * sg, y: -2.9 + wob }) } };
}

/** Cheap 0..1 hash for the dither that brings the kids in. */
const dither = (x: number, y: number, s: number) => {
  let h = (Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s + 1, 1274126177)) >>> 0;
  h = Math.imul(h ^ (h >>> 13), 1103515245) >>> 0;
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};

export function drawPerched(f: PerchFrame) {
  if (f.show <= 0) {
    perch.last = -1;
    perch.kites = [];
    return;
  }
  const dt = perch.last < 0 ? 0 : Math.min(0.1, Math.max(0, f.t - perch.last));
  perch.last = f.t;
  const e = ease(clamp01(f.show));
  // They do not fall out of the sky: each kid fades in on the spot, cell by cell (like the clouds and
  // grass dissolve), one after another, so nobody ever floats in mid air.
  const reveal = (n: number) => clamp01(e * 1.7 - n * 0.14);
  const frameFor = (n: number): KidsFrame => {
    const r = reveal(n);
    return {
      t: f.t,
      cols: f.cols,
      rows: f.rows,
      edge: NO_EDGE,
      rise: 0,
      put: (x, y, w) => {
        if (r >= 1 || dither(Math.round(x), Math.round(y), n) < r) f.put(x, y, w);
      },
    };
  };

  const hands: (Pt | null)[] = [];
  f.seats.forEach((seat, n) => {
    const look = LOOKS[seat.kid];
    let pose: Pose;
    let ground: number;
    if (seat.kind === "sit") {
      pose = perchPose(f.t, n * 2.1);
      const lowest = Math.max(pose.legN.foot.y, pose.legF.foot.y, 1.6);
      ground = seat.y - 2 + lowest; // the hip rests 2 rows above the surface
    } else {
      pose = holdPose(f.t + n, seat.face === -1); // the kite is up-left (the wind blows left), they face it
      ground = seat.y + 1; // standing, feet a little into the green
    }
    hands[n] = drawKid(frameFor(n), Math.round(seat.x), Math.round(ground), pose, {
      look,
      face: seat.face,
      t: f.t,
      offset: n * 1.7,
      wind: 0.9,
      lift: 0,
      tear: false,
      sweat: false,
      alert: false,
      dust: -1,
    });
  });

  // kites last, over everything; one per standing flyer
  let ki = 0;
  f.seats.forEach((seat, n) => {
    if (seat.kind !== "kite") return;
    const fl = FLYERS[ki % FLYERS.length];
    const hand = hands[n];
    if (!hand) return;
    const L = fl.length;
    if (!perch.kites[ki]) perch.kites[ki] = { x: -L * 0.55, y: -3, vx: 0, vy: 0 }; // starts low and slack, then the breeze takes it
    const kt = perch.kites[ki];
    if (dt > 0) stepKite(kt, 0, 0, L, f.t, dt, ki, perchWind);
    kite(frameFor(n), f.t, hand, fl, kt, hand, perchWind(f.t));
    ki++;
  });
}
