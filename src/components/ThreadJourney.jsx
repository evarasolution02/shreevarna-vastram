import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import "./ThreadJourney.css";

const ANCHOR = 0.7; // thread ni tip screen na 70% height par
const GUTTER = 40;
const RADIUS = 22;
const ROW_GAP = 16; // card text ni niche thread nu gap
const SWEEP = 140; // horizontal line ketla px scroll ma draw thay

/* Card ni niche dot: thread tya pahonche tyare gold thay */
function Node({ x, y, p, r, progress }) {
  const lit = useTransform(progress, (v) => (v >= p - 0.0008 ? 1 : 0));
  const opacity = useSpring(lit, { stiffness: 260, damping: 30 });

  return (
    <>
      <circle cx={x} cy={y} r={r} className="sv-thread-node" />
      <motion.circle
        cx={x}
        cy={y}
        r={r}
        className="sv-thread-node-lit"
        style={{ opacity }}
      />
    </>
  );
}

/* END: saree badge (thread pahonche tyare pop-up thay) */
function SareeEnd({ x, y, progress }) {
  const show = useTransform(progress, (v) => (v >= 0.995 ? 1 : 0));
  const smooth = useSpring(show, { stiffness: 220, damping: 18 });
  const scale = useTransform(smooth, [0, 1], [0.4, 1]);

  return (
    <g transform={`translate(${x} ${y})`}>
      <motion.g style={{ opacity: smooth, scale }}>
        {/* badge */}
        <circle r="23" fill="#f7f0e3" stroke="#c99a45" strokeWidth="2" />
        <circle r="19" fill="none" stroke="#c99a45" strokeWidth="0.8" opacity="0.5" />

        {/* saree pallu */}
        <path
          d="M-10 -14 L10 -14 Q14 0 9 14 Q0 9.5 -9 14 Q-14 0 -10 -14 Z"
          fill="#641329"
        />

        {/* pleats */}
        <path
          d="M-4 -14 Q-5.5 0 -4 11 M1 -14 Q0 0 1 11 M6 -14 Q6.5 0 5.5 11"
          fill="none"
          stroke="#c99a45"
          strokeWidth="0.6"
          opacity="0.45"
        />

        {/* zari borders */}
        <path d="M-10.5 -10 H10.5" stroke="#e8cc91" strokeWidth="1.6" />
        <path d="M-12 7 Q0 3.5 12 7" fill="none" stroke="#e8cc91" strokeWidth="1.6" />
        <path d="M-11.5 10 Q0 6.5 11.5 10" fill="none" stroke="#c99a45" strokeWidth="0.8" />

        {/* butis */}
        <circle cx="-5" cy="-4.5" r="1.2" fill="#e8cc91" />
        <circle cx="0" cy="-4.5" r="1.2" fill="#e8cc91" />
        <circle cx="5" cy="-4.5" r="1.2" fill="#e8cc91" />
        <circle cx="-2.5" cy="0" r="1.2" fill="#e8cc91" />
        <circle cx="2.5" cy="0" r="1.2" fill="#e8cc91" />
      </motion.g>
    </g>
  );
}

export default function ThreadJourney({ containerRef }) {
  const [path, setPath] = useState("");
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [nodes, setNodes] = useState([]);

  const measureRef = useRef(null);
  const tableRef = useRef([]);
  const nodeDefsRef = useRef([]);

  const target = useMotionValue(0);
  const progress = useSpring(target, { stiffness: 70, damping: 22, mass: 0.6 });

  const tipX = useTransform(progress, (v) => {
    const el = measureRef.current;
    return el ? el.getPointAtLength(v * el.getTotalLength()).x : 0;
  });
  const tipY = useTransform(progress, (v) => {
    const el = measureRef.current;
    return el ? el.getPointAtLength(v * el.getTotalLength()).y : 0;
  });
  const tipOpacity = useTransform(progress, [0, 0.004, 0.995, 1], [0, 1, 1, 0]);

  /* ================= BUILD PATH ================= */
  useEffect(() => {
    const container = containerRef?.current;
    if (!container) return;

    let frame;

    const buildPath = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const width = container.clientWidth;
        const height = container.scrollHeight;
        const cRect = container.getBoundingClientRect();

        // sections / needle / spool (animate nathi thata)
        const rectOf = (el) => {
          if (!el) return null;
          const r = el.getBoundingClientRect();
          return {
            left: r.left - cRect.left,
            right: r.right - cRect.left,
            top: r.top - cRect.top,
            bottom: r.bottom - cRect.top,
            cx: r.left - cRect.left + r.width / 2,
            cy: r.top - cRect.top + r.height / 2,
          };
        };

        // cards (animate thay chhe) -> transform ni asar nahi
        const boxOf = (el) => {
          let x = 0;
          let y = 0;
          let n = el;
          while (n && n !== container) {
            x += n.offsetLeft;
            y += n.offsetTop;
            n = n.offsetParent;
          }
          return {
            left: x,
            right: x + el.offsetWidth,
            top: y,
            bottom: y + el.offsetHeight,
            cx: x + el.offsetWidth / 2,
          };
        };

        const needle = rectOf(container.querySelector("[data-thread-start]"));
        if (!needle) return;

        const endRect = rectOf(container.querySelector(".sv-thread-end"));

        const left =
          endRect && endRect.cx > 10 && endRect.cx < 120 ? endRect.cx : GUTTER;
        const right = width - GUTTER;

        const points = [];
        const nodeDefs = [];
        const add = (x, y) => {
          const last = points[points.length - 1];
          if (!last || Math.abs(last.x - x) > 0.5 || Math.abs(last.y - y) > 0.5) {
            points.push({ x, y });
          }
        };

        /* 1. Machine needle -> right gutter -> Collections bottom -> left */
        add(needle.cx, needle.cy);
        add(needle.cx, needle.cy + 36);
        add(right, needle.cy + 36);

        const collections = rectOf(container.querySelector(".sv-collections"));
        const cY = collections ? collections.bottom - 22 : needle.cy + 200;
        add(right, cY);
        add(left, cY);

        let x = left; // thread ni current side

        /* 2. PROCESS: snake, card dots */
        const cards = Array.from(container.querySelectorAll(".sv-process-card"))
          .map(boxOf)
          .sort((a, b) => a.top - b.top || a.left - b.left);

        if (!cards.length) {
          console.warn("ThreadJourney: .sv-process-card malyu nahi");
        }

        const rows = [];
        cards.forEach((c) => {
          const row = rows.find((r) => Math.abs(r.top - c.top) < 30);
          if (row) {
            row.bottom = Math.max(row.bottom, c.bottom);
            row.cards.push(c);
          } else {
            rows.push({ top: c.top, bottom: c.bottom, cards: [c] });
          }
        });
        rows.sort((a, b) => a.top - b.top);

        rows.forEach((row) => {
          const y = row.bottom + ROW_GAP;
          const goingRight = x <= left + 1;
          const endX = goingRight ? right : left;

          add(x, y); // gutter ma niche
          add(endX, y); // card ni niche sweep
          x = endX;

          row.cards.forEach((c) => nodeDefs.push({ x: c.cx, y, r: 5 }));
        });

        /* 3. Partnership bottom -> left gutter */
        const partnership = rectOf(container.querySelector(".sv-partnership"));
        if (partnership) {
          const pY = partnership.bottom - 18;
          add(x, pY);
          add(left, pY);
          x = left;
        } else if (x !== left) {
          const lastY = points[points.length - 1].y + 80;
          add(x, lastY);
          add(left, lastY);
          x = left;
        }

        /* 4. END: FAQ left-bottom (saree badge) */
        if (endRect) {
          add(left, endRect.cy);
          add(endRect.cx, endRect.cy);
          nodeDefs.push({ x: endRect.cx, y: endRect.cy, r: 13, end: true });
        } else {
          const faq = rectOf(container.querySelector("#faq"));
          if (faq) {
            add(left, faq.bottom - 35);
            nodeDefs.push({ x: left, y: faq.bottom - 35, r: 13, end: true });
          }
        }

        if (points.length < 2) return;

        /* Rounded corners */
        let d = `M ${points[0].x} ${points[0].y}`;
        for (let i = 1; i < points.length - 1; i++) {
          const p = points[i - 1];
          const c = points[i];
          const n = points[i + 1];
          const bl = Math.hypot(c.x - p.x, c.y - p.y);
          const al = Math.hypot(n.x - c.x, n.y - c.y);
          if (bl < 0.5 || al < 0.5) continue;
          const r = Math.min(RADIUS, bl / 2, al / 2);
          d += ` L ${c.x + ((p.x - c.x) / bl) * r} ${c.y + ((p.y - c.y) / bl) * r}`;
          d += ` Q ${c.x} ${c.y} ${c.x + ((n.x - c.x) / al) * r} ${c.y + ((n.y - c.y) / al) * r}`;
        }
        const last = points[points.length - 1];
        d += ` L ${last.x} ${last.y}`;

        nodeDefsRef.current = nodeDefs;
        setPath((prev) => (prev === d ? prev : d));
        setDimensions((prev) =>
          prev.width === width && prev.height === height ? prev : { width, height }
        );
      });
    };

    buildPath();

    const ro = new ResizeObserver(buildPath);
    ro.observe(container);
    Array.from(container.children).forEach((c) => ro.observe(c));

    const imgs = container.querySelectorAll("img");
    imgs.forEach((img) => img.addEventListener("load", buildPath));
    window.addEventListener("resize", buildPath);
    document.fonts?.ready.then(buildPath);

    const t1 = setTimeout(buildPath, 800);
    const t2 = setTimeout(buildPath, 2000);

    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(t1);
      clearTimeout(t2);
      ro.disconnect();
      window.removeEventListener("resize", buildPath);
      imgs.forEach((img) => img.removeEventListener("load", buildPath));
    };
  }, [containerRef]);

  /* ================= SCROLL -> PROGRESS ================= */
  const updateTarget = () => {
    const container = containerRef?.current;
    const table = tableRef.current;
    if (!container || !table.length) return;

    const vh = window.innerHeight;

    // FAQ spool (ke FAQ ni bottom) screen ma aave tyare line poori
    const endEl =
      container.querySelector(".sv-thread-end") ||
      container.querySelector("#faq");

    if (endEl) {
      const r = endEl.getBoundingClientRect();
      const reached = endEl.classList.contains("sv-thread-end")
        ? r.top <= vh * 0.92
        : r.bottom <= vh * 0.98;
      if (reached) return target.set(1);
    }

    // page bottom par pan hamesha poori
    const atBottom =
      vh + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atBottom) return target.set(1);

    const top = container.getBoundingClientRect().top;
    const y = vh * ANCHOR - top;

    if (y <= table[0].v) return target.set(0);

    let lo = 0;
    let hi = table.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (table[mid].v <= y) lo = mid;
      else hi = mid - 1;
    }
    target.set(table[lo].p);
  };

  /* ================= SAMPLE PATH =================
     Vertical: tip screen ni 70% line par rahe.
     Horizontal: SWEEP px scroll ma dhire dhire draw thay. */
  useEffect(() => {
    const el = measureRef.current;
    if (!el || !path) return;

    const total = el.getTotalLength();
    const steps = Math.min(4000, Math.max(60, Math.ceil(total / 3)));

    const s = [];
    for (let i = 0; i <= steps; i++) {
      const p = i / steps;
      const pt = el.getPointAtLength(p * total);
      s.push({ p, x: pt.x, y: pt.y });
    }

    const horiz = s.map((q, i) => {
      if (i === 0) return false;
      const a = s[i - 1];
      return Math.abs(q.x - a.x) > Math.abs(q.y - a.y);
    });
    horiz[0] = horiz[1];

    const table = new Array(s.length);
    let v = s[0].y;
    let i = 0;

    while (i < s.length) {
      let j = i;
      while (j + 1 < s.length && horiz[j + 1] === horiz[i]) j++;

      const v0 = v;

      if (horiz[i]) {
        for (let k = i; k <= j; k++) {
          v = Math.max(v, v0 + ((k - i + 1) / (j - i + 1)) * SWEEP);
          table[k] = { p: s[k].p, v };
        }
      } else {
        const ya = s[i].y;
        const yb = s[j].y;
        const end = Math.max(yb, v0);
        for (let k = i; k <= j; k++) {
          const t =
            yb === ya ? 1 : Math.min(1, Math.max(0, (s[k].y - ya) / (yb - ya)));
          v = Math.max(v, v0 + t * (end - v0));
          table[k] = { p: s[k].p, v };
        }
      }
      i = j + 1;
    }

    tableRef.current = table;

    // darek dot ni "p" = path par sauthi najik sample
    const defs = nodeDefsRef.current;
    setNodes(
      defs.map((n) => {
        let best = s[0];
        let bd = Infinity;
        for (const q of s) {
          const dd = Math.hypot(q.x - n.x, q.y - n.y);
          if (dd < bd) {
            bd = dd;
            best = q;
          }
        }
        return { ...n, p: n.end ? 1 : best.p };
      })
    );

    updateTarget();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path]);

  useEffect(() => {
    window.addEventListener("scroll", updateTarget, { passive: true });
    window.addEventListener("resize", updateTarget);
    updateTarget();
    return () => {
      window.removeEventListener("scroll", updateTarget);
      window.removeEventListener("resize", updateTarget);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <svg
      className="sv-thread-journey"
      width={dimensions.width}
      height={dimensions.height}
      viewBox={`0 0 ${dimensions.width} ${dimensions.height}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="sv-silk-gradient" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E8CC91" />
          <stop offset="50%" stopColor="#C99A45" />
          <stop offset="100%" stopColor="#E7BD69" />
        </linearGradient>
        <filter id="sv-silk-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="1.8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {path && (
        <>
          <path ref={measureRef} d={path} fill="none" stroke="none" />

          <motion.path
            d={path}
            className="sv-thread-glow"
            pathLength="1"
            style={{ pathLength: progress }}
          />
          <motion.path
            d={path}
            className="sv-thread-line"
            pathLength="1"
            style={{ pathLength: progress }}
          />

          {nodes.map((n, i) =>
            n.end ? (
              <SareeEnd key={i} x={n.x} y={n.y} progress={progress} />
            ) : (
              <Node key={i} x={n.x} y={n.y} p={n.p} r={n.r} progress={progress} />
            )
          )}

          <motion.circle
            className="sv-thread-tip"
            r="4.5"
            style={{ cx: tipX, cy: tipY, opacity: tipOpacity }}
          />
        </>
      )}
    </svg>
  );
}