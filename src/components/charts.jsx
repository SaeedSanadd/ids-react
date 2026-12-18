import { Fragment, useEffect, useRef, useState } from 'react';
import { cn } from '../lib/utils';

const TIP =
  'pointer-events-none absolute z-5 -translate-x-1/2 -translate-y-[115%] rounded-[9px] bg-navy px-[11px] py-2 text-[11.5px] whitespace-nowrap text-white shadow-pop transition-opacity duration-120';
const TIP_TITLE = 'mb-[3px] block text-[11px] font-semibold text-[#9DC0EE]';

/* ================= line chart ================= */
const W = 620, H = 240, PAD_L = 38, PAD_R = 14, PAD_T = 14, PAD_B = 30;

export function LineChart({ series, labels, yMax }) {
  const [gid] = useState(() => 'g' + Math.random().toString(36).slice(2, 7));
  const [tip, setTip] = useState({ index: null, visible: false });

  const iw = W - PAD_L - PAD_R, ih = H - PAD_T - PAD_B;
  const max = yMax || Math.max(...series.flatMap(s => s.data)) * 1.15;
  const x = i => PAD_L + (iw * i) / (labels.length - 1);
  const y = v => PAD_T + ih - (ih * v) / max;

  const steps = 4;
  const grid = [];
  for (let g = 0; g <= steps; g++) {
    const v = (max / steps) * g, yy = y(v);
    grid.push(
      <Fragment key={g}>
        <line x1={PAD_L} y1={yy} x2={W - PAD_R} y2={yy} stroke="#E3EAF3" strokeWidth="1" strokeDasharray={g ? '4 5' : undefined} />
        <text x={PAD_L - 8} y={yy + 4} textAnchor="end" fontSize="10" fill="#8A97A8">{Math.round(v)}</text>
      </Fragment>
    );
  }

  const every = Math.ceil(labels.length / 6);
  const points = s => s.data.map((v, i) => [x(i), y(v)]);
  const curve = s => {
    const pts = points(s);
    let d = `M ${pts[0][0]} ${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1], mx = (x0 + x1) / 2;
      d += ` C ${mx} ${y0}, ${mx} ${y1}, ${x1} ${y1}`;
    }
    return d;
  };
  const area = s => {
    const pts = points(s);
    let d = `M ${pts[0][0]} ${PAD_T + ih}`;
    pts.forEach(p => { d += ` L ${p[0]} ${p[1]}`; });
    return d + ` L ${pts[pts.length - 1][0]} ${PAD_T + ih} Z`;
  };

  const onMove = e => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * W;
    let best = 0, bd = 1e9;
    labels.forEach((_, i) => { const d = Math.abs(x(i) - px); if (d < bd) { bd = d; best = i; } });
    setTip({ index: best, visible: true });
  };

  const i = tip.index != null && tip.index < labels.length ? tip.index : null;
  const tipStyle = { opacity: tip.visible ? 1 : 0 };
  if (i != null) {
    tipStyle.left = `${(x(i) / W) * 100}%`;
    tipStyle.top = `${(Math.min(...series.map(s => y(s.data[i]))) / H) * 100}%`;
  }

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="none"
        className="block w-full"
        style={{ height: `${H}px` }}
        onMouseMove={onMove}
        onMouseLeave={() => setTip(t => ({ ...t, visible: false }))}
      >
        <defs>
          {series.map((s, si) => (
            <linearGradient key={si} id={`${gid}${si}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={s.color} stopOpacity="0.22" />
              <stop offset="100%" stopColor={s.color} stopOpacity="0" />
            </linearGradient>
          ))}
        </defs>
        {grid}
        {labels.map((l, li) => (li % every === 0 || li === labels.length - 1) && (
          <text key={li} x={x(li)} y={H - 8} textAnchor="middle" fontSize="10" fill="#8A97A8">{l}</text>
        ))}
        {series.map((s, si) => <path key={si} d={area(s)} fill={`url(#${gid}${si})`} stroke="none" />)}
        {series.map((s, si) => (
          <path key={si} d={curve(s)} fill="none" stroke={s.color} strokeWidth="2.6" strokeLinecap="round" strokeDasharray={s.dash ? '6 5' : undefined} />
        ))}
      </svg>
      <div className={TIP} style={tipStyle}>
        {i != null && (
          <>
            <b className={TIP_TITLE}>{labels[i]}</b>
            {series.map((s, si) => (
              <div key={si} className="flex items-center gap-1.5">
                <i className="size-2 rounded-[2px]" style={{ background: s.color }} />
                {`${s.name}: `}
                <strong>&nbsp;{s.data[i].toLocaleString()}</strong>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}

/* ================= donut chart ================= */
const SIZE = 230, C = SIZE / 2, R = 86, SW = 26;

export function DonutChart({ data, centerValue, centerLabel }) {
  const [shown, setShown] = useState(false);
  const [tip, setTip] = useState({ text: '', left: 0, top: 0, visible: false });
  const wrapRef = useRef(null);

  // Fade the segments in, like the original.
  useEffect(() => {
    let timer;
    const raf = requestAnimationFrame(() => { timer = setTimeout(() => setShown(true), 60); });
    return () => { cancelAnimationFrame(raf); clearTimeout(timer); };
  }, []);

  const total = data.reduce((s, d) => s + d.value, 0);
  const circ = 2 * Math.PI * R;
  let off = 0;
  const segs = data.map(d => {
    const frac = d.value / total;
    const seg = {
      ...d,
      dash: `${frac * circ - 3} ${circ - frac * circ + 3}`,
      rot: -90 + (off / total) * 360,
      start: off,
      end: off + d.value
    };
    off += d.value;
    return seg;
  });

  const onMove = e => {
    const svgRect = e.currentTarget.ownerSVGElement.getBoundingClientRect();
    let angle = (Math.atan2(e.clientY - (svgRect.top + svgRect.height / 2), e.clientX - (svgRect.left + svgRect.width / 2)) * 180) / Math.PI + 90;
    if (angle < 0) angle += 360;
    const pos = (angle / 360) * total;
    const seg = segs.find(s => pos >= s.start && pos < s.end) || segs[segs.length - 1];
    const wrap = wrapRef.current.getBoundingClientRect();
    setTip({
      text: `${seg.name}: ${seg.value.toLocaleString()} records`,
      left: e.clientX - wrap.left,
      top: e.clientY - wrap.top,
      visible: true
    });
  };

  return (
    <div ref={wrapRef} className="relative flex justify-center">
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="block size-[230px]">
        <circle cx={C} cy={C} r={R} fill="none" stroke="#EDF2F9" strokeWidth={SW} />
        {segs.map((s, si) => (
          <circle
            key={si}
            cx={C} cy={C} r={R}
            fill="none"
            stroke={s.color}
            strokeWidth={SW}
            strokeDasharray={s.dash}
            strokeDashoffset="0"
            transform={`rotate(${s.rot} ${C} ${C})`}
            strokeLinecap="round"
            className={cn('transition-opacity duration-500', shown ? 'opacity-100' : 'opacity-0')}
          />
        ))}
        <circle
          cx={C} cy={C} r={R}
          fill="none"
          stroke="transparent"
          strokeWidth="34"
          className="cursor-pointer"
          onMouseMove={onMove}
          onMouseLeave={() => setTip(t => ({ ...t, visible: false }))}
        />
        <text x={C} y={C - 4} textAnchor="middle" fontSize="30" className="fill-txt font-poppins font-bold">{centerValue}</text>
        <text x={C} y={C + 16} textAnchor="middle" className="fill-txt-2 text-[10.5px]">{centerLabel}</text>
      </svg>
      <div className={TIP} style={{ opacity: tip.visible ? 1 : 0, left: `${tip.left}px`, top: `${tip.top}px` }}>
        {tip.text && <b className={TIP_TITLE}>{tip.text}</b>}
      </div>
    </div>
  );
}
