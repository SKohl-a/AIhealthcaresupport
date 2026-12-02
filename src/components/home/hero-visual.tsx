import { Check, Database, Sparkles, Zap } from "lucide-react";

/**
 * Abstract "connected healthcare ecosystem" illustration.
 * Built entirely in HTML/SVG (no images) and laid out in a fixed 600×560
 * frame that scales with container-query units so proportions hold at
 * every breakpoint.
 */

// Positions are expressed as percentages of the 600×560 frame.
const pos = (left: number, top: number, width: number) => ({
  left: `${(left / 600) * 100}%`,
  top: `${(top / 560) * 100}%`,
  width: `${(width / 600) * 100}%`,
});

const card =
  "absolute rounded-[2cqw] border border-line bg-white/95 shadow-[0_1px_2px_rgb(16_28_53/0.05),0_18px_44px_-18px_rgb(16_28_53/0.28)] backdrop-blur-sm";

const connectors = [
  { id: "ehr", d: "M95 118 V190 Q95 205 110 205 H150" }, // EHR → app
  { id: "auto", d: "M110 428 V378 Q110 363 125 363 H150" }, // automation → app
  { id: "dash", d: "M450 190 H485 Q500 190 500 175 V130" }, // app → dashboard
  { id: "ai", d: "M450 372 H465 Q480 372 480 387 V436" }, // app → AI
];

const rows = [
  { id: "REF-2041", dept: "Cardiology", status: "Routed", tone: "green" },
  { id: "REF-2042", dept: "Orthopedics", status: "Verifying", tone: "blue" },
  { id: "REF-2043", dept: "Imaging", status: "Scheduled", tone: "cyan" },
  { id: "REF-2044", dept: "Dermatology", status: "New", tone: "gray" },
] as const;

const toneClass: Record<(typeof rows)[number]["tone"], string> = {
  green: "bg-emerald-50 text-emerald-700 ring-emerald-600/15",
  blue: "bg-brand-50 text-brand-700 ring-brand-600/15",
  cyan: "bg-accent-50 text-accent-600 ring-accent-500/20",
  gray: "bg-surface text-muted ring-navy-900/10",
};

const bars = [38, 52, 44, 63, 58, 71, 86];

export function HeroVisual() {
  return (
    <div className="@container relative w-full">
      <div
        role="img"
        aria-label="Illustration of an EHR, workflow automation, a custom application, a reporting dashboard, and an AI assistant connected by flowing data."
        className="relative aspect-[600/560] w-full text-[2.05cqw] leading-[1.35] text-ink select-none"
      >
        {/* Atmosphere */}
        <div className="bg-dots absolute inset-[6%] rounded-[4cqw] opacity-70 [mask-image:radial-gradient(closest-side,#000,transparent)]" />
        <div className="absolute inset-[14%] rounded-full bg-[radial-gradient(closest-side,rgb(53_106_230/0.18),transparent)] blur-2xl" />
        <div className="absolute top-[52%] left-[60%] h-[40%] w-[40%] rounded-full bg-[radial-gradient(closest-side,rgb(92_200_232/0.22),transparent)] blur-2xl" />

        {/* Connectors */}
        <svg viewBox="0 0 600 560" className="absolute inset-0 h-full w-full overflow-visible" fill="none">
          {connectors.map((c) => (
            <g key={c.id}>
              <path d={c.d} stroke="#D2D9E4" strokeWidth="1.5" />
              <path
                d={c.d}
                stroke={c.id === "dash" || c.id === "ai" ? "#5CC8E8" : "#356AE6"}
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeDasharray="0 10"
                className="animate-flow"
              />
            </g>
          ))}
          {/* Ports on the app window */}
          {[
            [150, 205],
            [150, 363],
            [450, 190],
            [450, 372],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="4" fill="#fff" stroke="#356AE6" strokeWidth="2" />
          ))}
        </svg>

        {/* ── Custom application (center) ───────────────────────── */}
        <div
          className={`${card} z-10 overflow-hidden shadow-[0_2px_4px_rgb(16_28_53/0.05),0_30px_70px_-24px_rgb(16_28_53/0.4)] animate-fade-up [animation-delay:120ms]`}
          style={pos(150, 150, 300)}
        >
          <div className="flex items-center gap-[1.2cqw] border-b border-line bg-surface/80 px-[2cqw] py-[1.5cqw]">
            <span className="flex gap-[0.8cqw]">
              <span className="size-[1.3cqw] rounded-full bg-[#E5E9F0]" />
              <span className="size-[1.3cqw] rounded-full bg-[#E5E9F0]" />
              <span className="size-[1.3cqw] rounded-full bg-[#E5E9F0]" />
            </span>
            <span className="mx-auto rounded-[1cqw] border border-line bg-white px-[2.4cqw] py-[0.3cqw] font-mono text-[1.6cqw] text-subtle">
              intake-hub / referrals
            </span>
          </div>
          <div className="flex">
            <div className="flex flex-col gap-[1.4cqw] border-r border-line px-[1.6cqw] py-[2cqw]">
              <span className="size-[2.6cqw] rounded-[0.7cqw] bg-navy-900" />
              <span className="size-[2.6cqw] rounded-[0.7cqw] bg-brand-100" />
              <span className="size-[2.6cqw] rounded-[0.7cqw] bg-surface ring-1 ring-line" />
              <span className="size-[2.6cqw] rounded-[0.7cqw] bg-surface ring-1 ring-line" />
            </div>
            <div className="min-w-0 flex-1 px-[2.4cqw] py-[2cqw]">
              <div className="flex items-center justify-between">
                <span className="text-[2.35cqw] font-semibold tracking-tight">Referral queue</span>
                <span className="rounded-full bg-navy-900 px-[1.4cqw] py-[0.25cqw] text-[1.55cqw] font-medium text-white">
                  Custom app
                </span>
              </div>
              <div className="mt-[1.8cqw] divide-y divide-line rounded-[1.2cqw] border border-line">
                {rows.map((r) => (
                  <div key={r.id} className="flex items-center gap-[1.4cqw] px-[1.6cqw] py-[1.25cqw]">
                    <span className="font-mono text-[1.65cqw] text-subtle">{r.id}</span>
                    <span className="flex-1 truncate text-[1.85cqw]">{r.dept}</span>
                    <span
                      className={`rounded-full px-[1.2cqw] py-[0.15cqw] text-[1.55cqw] font-medium ring-1 ${toneClass[r.tone]}`}
                    >
                      {r.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── EHR (top-left) ─────────────────────────────────────── */}
        <div className={`${card} p-[2cqw] animate-fade-up`} style={pos(0, 30, 190)}>
          <div className="flex items-center gap-[1.4cqw]">
            <span className="flex size-[4.2cqw] items-center justify-center rounded-[1cqw] bg-navy-900 text-accent-400">
              <Database className="size-[2.3cqw]" strokeWidth={2.2} />
            </span>
            <div className="min-w-0">
              <div className="text-[2.15cqw] font-semibold tracking-tight">EHR / EMR</div>
              <div className="flex items-center gap-[0.8cqw] text-[1.6cqw] text-muted">
                <span className="size-[1cqw] animate-pulse-soft rounded-full bg-emerald-500" />
                Sync active
              </div>
            </div>
          </div>
          <div className="mt-[1.6cqw] flex gap-[0.8cqw]">
            {["FHIR", "HL7", "API"].map((t) => (
              <span
                key={t}
                className="rounded-[0.7cqw] border border-line bg-surface px-[1cqw] py-[0.1cqw] font-mono text-[1.45cqw] text-muted"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* ── Dashboard (top-right) ──────────────────────────────── */}
        <div className={`${card} p-[2cqw] animate-fade-up [animation-delay:200ms]`} style={pos(400, 0, 200)}>
          <div className="flex items-baseline justify-between">
            <span className="text-[2.05cqw] font-semibold tracking-tight">Operations</span>
            <span className="font-mono text-[1.45cqw] text-subtle">THIS WEEK</span>
          </div>
          <div className="mt-[0.4cqw] text-[1.6cqw] text-muted">Referrals processed</div>
          <div className="mt-[1.6cqw] flex h-[8cqw] items-end gap-[0.9cqw]">
            {bars.map((h, i) => (
              <span
                key={i}
                className={`flex-1 rounded-t-[0.6cqw] ${i === bars.length - 1 ? "bg-brand-600" : "bg-brand-100"}`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
        </div>

        {/* ── Workflow automation (bottom-left) ──────────────────── */}
        <div className={`${card} p-[2cqw] animate-fade-up [animation-delay:280ms]`} style={pos(0, 428, 230)}>
          <div className="flex items-center gap-[1cqw]">
            <Zap className="size-[2.3cqw] text-brand-600" strokeWidth={2.2} />
            <span className="text-[2.05cqw] font-semibold tracking-tight">Workflow automation</span>
          </div>
          <ol className="mt-[1.4cqw] space-y-[0.9cqw] text-[1.75cqw]">
            {["Fax received", "Data extracted"].map((s) => (
              <li key={s} className="flex items-center gap-[1.1cqw] text-muted">
                <span className="flex size-[2.3cqw] items-center justify-center rounded-full bg-emerald-50 text-emerald-600 ring-1 ring-emerald-600/20">
                  <Check className="size-[1.4cqw]" strokeWidth={3} />
                </span>
                {s}
              </li>
            ))}
            <li className="flex items-center gap-[1.1cqw] font-medium text-ink">
              <span className="flex size-[2.3cqw] items-center justify-center rounded-full bg-brand-50 ring-1 ring-brand-600/25">
                <span className="size-[0.9cqw] animate-pulse-soft rounded-full bg-brand-600" />
              </span>
              Task assigned to intake
            </li>
          </ol>
        </div>

        {/* ── AI assistant (bottom-right) ────────────────────────── */}
        <div className={`${card} p-[2cqw] animate-fade-up [animation-delay:360ms]`} style={pos(350, 436, 250)}>
          <div className="flex items-center gap-[1cqw]">
            <span className="flex size-[3.4cqw] items-center justify-center rounded-[0.9cqw] bg-gradient-to-br from-brand-600 to-accent-400 text-white">
              <Sparkles className="size-[2cqw]" strokeWidth={2.2} />
            </span>
            <span className="text-[2.05cqw] font-semibold tracking-tight">AI assistant</span>
          </div>
          <div className="mt-[1.4cqw] space-y-[0.9cqw] text-[1.7cqw]">
            <p className="ml-auto w-fit max-w-[90%] rounded-[1.2cqw] rounded-br-[0.4cqw] bg-surface px-[1.4cqw] py-[0.7cqw] text-muted">
              Which referrals need follow-up?
            </p>
            <p className="w-fit max-w-[95%] rounded-[1.2cqw] rounded-bl-[0.4cqw] bg-brand-50 px-[1.4cqw] py-[0.7cqw] text-navy-900">
              3 are missing documents. Follow-up requests drafted for review.
            </p>
          </div>
        </div>
      </div>
      <p className="mt-3 text-center font-mono text-[10.5px] tracking-[0.12em] text-subtle uppercase">
        Illustrative example
      </p>
    </div>
  );
}
