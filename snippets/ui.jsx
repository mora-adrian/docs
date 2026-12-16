/*
 * Console documentation components.
 *
 * These draw small, static illustrations that mirror the real app — status
 * pills, keyboard keys, a board card, the KPI strip — so a reader can match
 * what they see on screen to what this guide describes. Every value shown is
 * an example, never real shop data. Styles live in /style.css (.kx-*).
 */

const TONES = {
  needs: "Needs us",
  waiting: "Waiting",
  ontrack: "On track",
  late: "Late",
};

/** A status pill: neutral badge with a colored dot for the meaning tone. */
export const Pill = ({ tone = "needs", children }) => (
  <span className="kx-pill" data-tone={tone}>
    <span aria-hidden="true" className="kx-dot" />
    {children}
  </span>
);

/** The four meaning tones, side by side, with their plain-language names. */
export const ToneLegend = () => (
  <div className="kx-legend">
    {Object.keys(TONES).map((tone) => (
      <span className="kx-legend-item" key={tone}>
        <Pill tone={tone}>{TONES[tone]}</Pill>
      </span>
    ))}
  </div>
);

/** One keyboard key. Use several in a row for a shortcut. */
export const Key = ({ children }) => <kbd className="kx-key">{children}</kbd>;

/** A neutral outline badge, like the repair order number or role badges. */
export const Tag = ({ children }) => (
  <span className="kx-tag">{children}</span>
);

/** A small numbered marker that ties an illustration to a numbered list. */
export const Mark = ({ n }) => (
  <span aria-label={"Callout " + n} className="kx-mark">
    {n}
  </span>
);

const ScanIcon = ({ done }) => (
  <svg
    aria-hidden="true"
    className="kx-icon"
    data-state={done ? "done" : "open"}
    fill="none"
    height="14"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.6"
    viewBox="0 0 16 16"
    width="14"
  >
    <path d="M2 5V3.5A1.5 1.5 0 0 1 3.5 2H5M11 2h1.5A1.5 1.5 0 0 1 14 3.5V5M14 11v1.5a1.5 1.5 0 0 1-1.5 1.5H11M5 14H3.5A1.5 1.5 0 0 1 2 12.5V11" />
    <path d="M2 8h12" />
  </svg>
);

const WarnIcon = () => (
  <svg
    aria-hidden="true"
    className="kx-icon"
    data-state="warn"
    fill="none"
    height="14"
    stroke="currentColor"
    strokeLinecap="round"
    strokeLinejoin="round"
    strokeWidth="1.6"
    viewBox="0 0 16 16"
    width="14"
  >
    <path d="M5.2 1.8h5.6L14.2 5.2v5.6l-3.4 3.4H5.2L1.8 10.8V5.2z" />
    <path d="M8 5v3.5M8 11h.01" />
  </svg>
);

/**
 * An example card from the Repairs board. Numbered marks match the numbered
 * list that follows it on the page.
 */
export const BoardCardExample = () => (
  <div className="kx-card">
    <div className="kx-card-row kx-between">
      <span className="kx-mono kx-muted">
        <Mark n="1" /> 24-1087
      </span>
    </div>
    <div className="kx-card-row kx-strong">
      <span className="kx-avatar">JR</span>
      Jordan Rivera
      <Mark n="3" />
    </div>
    <div className="kx-card-row kx-muted">
      <span className="kx-avatar kx-avatar-sq">▲</span>
      2021 Subaru Outback
      <Mark n="4" />
    </div>
    <div className="kx-card-row kx-muted">
      <span className="kx-lineicon">▢</span> Example Insurance Co.
      <Mark n="5" />
    </div>
    <div className="kx-card-row kx-muted">
      <span className="kx-lineicon">◷</span> 12 (3)
      <Mark n="6" />
    </div>
    <div className="kx-card-row kx-muted">
      <span className="kx-lineicon">$</span> $4,200.00 (–$500.00)
      <Mark n="7" />
    </div>
    <div className="kx-card-foot">
      <span className="kx-muted">
        <span className="kx-avatar kx-avatar-sm">AL</span>
        <span className="kx-avatar kx-avatar-sm">MP</span>
        <span className="kx-avatar kx-avatar-sm kx-avatar-empty" />
        <Mark n="8" />
      </span>
      <span className="kx-warn">
        <ScanIcon done />
        <Mark n="2" />
        <WarnIcon />
        <Mark n="9" />
      </span>
    </div>
  </div>
);

/** An example KPI strip, like the one above the Repairs board. */
export const KpiStripExample = () => (
  <div className="kx-kpis">
    <div className="kx-kpi">
      <span className="kx-muted">In yesterday</span>
      <span className="kx-kpi-value">
        5 <span className="kx-delta kx-bad">▼ -1</span>
      </span>
    </div>
    <div className="kx-kpi">
      <span className="kx-muted">Out yesterday</span>
      <span className="kx-kpi-value">
        7 <span className="kx-delta kx-good">▲ +1</span>
      </span>
    </div>
    <div className="kx-kpi">
      <span className="kx-muted">Onsite</span>
      <span className="kx-kpi-value">
        98 <span className="kx-delta kx-bad">▼ -9</span>
      </span>
    </div>
    <div className="kx-kpi">
      <span className="kx-muted">Active repairs</span>
      <span className="kx-kpi-value">91</span>
    </div>
  </div>
);

/** The five-step severity meter, drawn at a given level (1 to 5). */
export const LikelihoodMeter = ({ level = 2 }) => (
  <span className="kx-meter" data-level={level}>
    {[1, 2, 3, 4, 5].map((n) => (
      <span className="kx-seg" data-on={n <= level ? "yes" : "no"} key={n} />
    ))}
    <span className="kx-meter-label">{level} of 5</span>
  </span>
);

/** A status rail: segments fill left to right up to the current status. */
export const StatusRail = ({ current = 3, total = 8, late = false }) => (
  <span className="kx-rail">
    {Array.from({ length: total }).map((_, i) => (
      <span
        className="kx-rail-seg"
        data-state={
          i < current - 1 ? "done" : i === current - 1 ? (late ? "late" : "now") : "todo"
        }
        key={i}
      />
    ))}
  </span>
);

/* ───────────────────────── Task-page building blocks ─────────────────────────
 * TaskMeta: the "at a glance" strip at the top of every task page.
 * Shot: a placeholder for a screenshot, GIF, or video that still needs to be
 *   captured. Each one says exactly what to capture so anyone on the team can
 *   produce it. Replace with <Frame> + an image once the file exists.
 * ─────────────────────────────────────────────────────────────────────────── */

/**
 * At-a-glance facts for a task. All props are optional strings.
 * who: roles that usually do this. where: the path in the app.
 * time: how long it takes. need: what must be true before you start.
 */
/* Meta values are plain strings. Render **Label** as bold, as in prose. */
const rich = (s) =>
  typeof s === "string" && s.includes("**")
    ? s.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))
    : s;

export const TaskMeta = ({ who, where, time, need }) => (
  <dl className="kx-meta not-prose">
    {who ? (
      <div className="kx-meta-item">
        <dt>Who</dt>
        <dd>{rich(who)}</dd>
      </div>
    ) : null}
    {where ? (
      <div className="kx-meta-item">
        <dt>Where</dt>
        <dd>{rich(where)}</dd>
      </div>
    ) : null}
    {time ? (
      <div className="kx-meta-item">
        <dt>Time</dt>
        <dd>{rich(time)}</dd>
      </div>
    ) : null}
    {need ? (
      <div className="kx-meta-item">
        <dt>You need</dt>
        <dd>{rich(need)}</dd>
      </div>
    ) : null}
  </dl>
);

/* The header block of a standard operating procedure (document control
 * plus the three elements of standard work: sequence lives in the page,
 * time and standard WIP live here). Every field is optional text.
 *   by       who does the work ("Done by")
 *   owner    the role that keeps the document current ("Document owner")
 *   rev      version and issue date, e.g. "1.0 · Issued December 16, 2026" */
export const SopMeta = ({ by, helpers, status, starts, done, time, wip, owner, rev }) => {
  const rows = [
    ["Done by", by],
    ["Helpers", helpers],
    ["Console status", status],
    ["Starts when", starts],
    ["Done when", done],
    ["Time standard", time],
    ["Standard WIP", wip],
    ["Document owner", owner],
    ["Version", rev],
  ].filter(([, value]) => value);
  return (
    <dl className="kx-meta not-prose">
      {rows.map(([label, value]) => (
        <div className="kx-meta-item" key={label}>
          <dt>{label}</dt>
          <dd>{rich(value)}</dd>
        </div>
      ))}
    </dl>
  );
};

/* A key point inside a job step (job breakdown format). Use one only when
 * the point passes a test: it keeps someone safe, it makes or breaks the
 * quality, or it is a technique that makes the step easier. "hold" marks a
 * stop where a second person must verify before the work goes on. Every key
 * point carries its reason in `why`. The label is a word plus a symbol, so
 * the type never depends on color alone. */
const KEY_POINT = {
  safety: { label: "Safety", mark: "⚠" },
  quality: { label: "Quality", mark: "◆" },
  technique: { label: "Technique", mark: "✎" },
  hold: { label: "Hold point", mark: "✋" },
};

export const KeyPoint = ({ type = "quality", why, children }) => {
  const kind = KEY_POINT[type] || KEY_POINT.quality;
  return (
    <div className="kx-kp not-prose" data-type={type}>
      <span className="kx-kp-label">
        <span className="kx-kp-mark" aria-hidden="true">{kind.mark}</span>{kind.label}
      </span>
      <div className="kx-kp-body">
        <div className="kx-kp-point">{children}</div>
        {why ? (
          <div className="kx-kp-why">
            <span className="kx-kp-why-label">Why:</span> {why}
          </div>
        ) : null}
      </div>
    </div>
  );
};

const SHOT_KIND = {
  screenshot: "Screenshot needed",
  gif: "Short screen recording (GIF) needed",
  video: "Video needed",
};

/**
 * Media placeholder.
 * id: unique, kebab-case, e.g. "text-a-client-composer".
 * kind: "screenshot" (default), "gif", or "video".
 * title: what the finished image shows, in a few words.
 * capture: exactly what to put on screen before capturing.
 * annotate: optional callouts, arrows, or highlights to add.
 * length: optional, for gif/video, e.g. "20 seconds".
 */
export const Shot = ({ id, kind = "screenshot", title, capture, annotate, length }) => (
  <figure className="kx-shot not-prose" data-kind={kind} data-shot-id={id}>
    <div className="kx-shot-head">
      <span aria-hidden="true" className="kx-shot-icon">
        {kind === "screenshot" ? "▣" : "▶"}
      </span>
      <span className="kx-shot-kind">{SHOT_KIND[kind] || SHOT_KIND.screenshot}</span>
      {id ? <code className="kx-shot-id">{id}</code> : null}
    </div>
    {title ? <p className="kx-shot-title">{title}</p> : null}
    {capture ? (
      <p className="kx-shot-line">
        <strong>Capture:</strong> {capture}
      </p>
    ) : null}
    {annotate ? (
      <p className="kx-shot-line">
        <strong>Annotate:</strong> {annotate}
      </p>
    ) : null}
    {length ? (
      <p className="kx-shot-line">
        <strong>Length:</strong> {length}
      </p>
    ) : null}
  </figure>
);
