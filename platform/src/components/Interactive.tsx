"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/** Scroll-reveal wrapper: adds .is-in via IntersectionObserver. */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "article" | "li";
}) {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("is-in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    // @ts-expect-error dynamic tag with ref
    <Tag ref={ref} className={`reveal ${className}`} style={{ "--d": `${delay}ms` } as CSSProperties}>
      {children}
    </Tag>
  );
}

/** Tracks pointer position for the glow-on-hover card effect. */
export function Glow({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className={className}
      onPointerMove={(e) => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
        el.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
      }}
    >
      {children}
    </div>
  );
}

export type ChatMsg = { who: "me" | "them" | "ai"; text: string };

/** Animated phone chat: messages appear one by one, then the loop restarts. */
export function LiveChat({
  name,
  status,
  msgs,
  typingLabel,
}: {
  name: string;
  status: string;
  msgs: ChatMsg[];
  typingLabel: string;
}) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(msgs.length);
      return;
    }
    let i = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      i += 1;
      setShown(i);
      timer = setTimeout(tick, i > msgs.length ? 4200 : 1150);
      if (i > msgs.length) i = 0;
    };
    timer = setTimeout(tick, 650);
    return () => clearTimeout(timer);
  }, [msgs.length]);

  return (
    <div className="relative mx-auto w-full max-w-[360px]">
      <div aria-hidden="true" className="ring-conic anim-spin-slow absolute -inset-10 rounded-full opacity-70" />
      <div aria-hidden="true" className="absolute -inset-8 rounded-[3.5rem] bg-gradient-to-br from-teal-400/30 via-sky-500/20 to-violet-500/30 blur-2xl" />
      <div className="anim-floaty glass-deep relative rounded-[2.7rem] p-3 shadow-2xl shadow-black/70">
        <div className="overflow-hidden rounded-[2.15rem] bg-[#050b16]">
          <div className="flex items-center gap-3 border-b border-white/10 bg-white/[.03] px-5 py-4">
            <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-teal-300 to-sky-500 text-lg font-black text-[#04211c]">
              {name[0]}
              <span className="absolute -bottom-0.5 -end-0.5 h-3.5 w-3.5 rounded-full border-2 border-[#050b16] bg-teal-300" />
            </span>
            <span>
              <span className="block font-black">{name}</span>
              <span className="block text-xs font-semibold text-teal-300">{status}</span>
            </span>
            <span aria-hidden="true" className="ms-auto flex items-end gap-1">
              {[10, 16, 22, 14].map((h, i) => (
                <span key={i} className="eq-bar w-1 rounded-full bg-teal-300/80" style={{ height: h, animationDelay: `${i * 0.14}s` }} />
              ))}
            </span>
          </div>
          <div className="flex min-h-[330px] flex-col justify-end gap-3 px-4 py-5" aria-hidden="true">
            {msgs.slice(0, shown).map((m, i) =>
              m.who === "ai" ? (
                <p key={i} className="msg-in glass rounded-2xl border-violet-300/30 px-4 py-3 text-sm font-bold leading-6 text-violet-100">
                  ✦ {m.text}
                </p>
              ) : (
                <div key={i} className={`msg-in flex ${m.who === "me" ? "justify-end" : "justify-start"}`}>
                  <p className={m.who === "me"
                    ? "max-w-[84%] rounded-3xl rounded-ee-md bg-gradient-to-l from-teal-400 to-sky-500 px-4 py-3 text-sm font-semibold leading-6 text-[#04211c] shadow-lg shadow-teal-500/20"
                    : "max-w-[84%] rounded-3xl rounded-es-md bg-white/10 px-4 py-3 text-sm leading-6 text-slate-100"}>
                    {m.text}
                    {m.who === "me" ? <span className="mt-1 block text-end text-[11px] font-black opacity-70">✓✓</span> : null}
                  </p>
                </div>
              ),
            )}
            {shown < msgs.length ? (
              <div className="flex justify-start" aria-label={typingLabel}>
                <p className="flex items-center gap-1.5 rounded-3xl rounded-es-md bg-white/10 px-4 py-3.5">
                  <span className="typing-dot h-2 w-2 rounded-full bg-teal-300" />
                  <span className="typing-dot h-2 w-2 rounded-full bg-teal-300" />
                  <span className="typing-dot h-2 w-2 rounded-full bg-teal-300" />
                </p>
              </div>
            ) : null}
          </div>
          <div className="flex items-center gap-2 border-t border-white/10 px-4 py-3" aria-hidden="true">
            <span className="flex-1 rounded-full bg-white/10 px-4 py-2.5 text-sm text-slate-500">…</span>
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-teal-300 to-sky-500 text-lg font-black text-[#04211c] shadow-lg shadow-teal-500/30">➤</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export type Tab = { id: string; label: string; icon: string; title: string; body: string; points: string[]; preview: string[] };

/** Interactive feature showcase with accessible tabs. */
export function FeatureTabs({ tabs, label }: { tabs: Tab[]; label: string }) {
  const [active, setActive] = useState(0);
  const t = tabs[active];
  return (
    <div>
      <div role="tablist" aria-label={label} className="flex flex-wrap gap-2.5">
        {tabs.map((tab, i) => (
          <button
            key={tab.id}
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={i === active}
            aria-controls={`panel-${tab.id}`}
            onClick={() => setActive(i)}
            className={`flex min-h-[52px] items-center gap-2 rounded-full px-5 font-black transition ${
              i === active
                ? "bg-gradient-to-l from-teal-300 via-sky-400 to-violet-400 text-[#04211c] shadow-lg shadow-teal-500/30"
                : "glass text-slate-200 hover:border-teal-300/60 hover:text-teal-200"
            }`}
          >
            <span aria-hidden="true">{tab.icon}</span> {tab.label}
          </button>
        ))}
      </div>
      <div
        key={t.id}
        role="tabpanel"
        id={`panel-${t.id}`}
        aria-labelledby={`tab-${t.id}`}
        className="tab-panel glass-deep mt-8 grid items-center gap-10 overflow-hidden rounded-[2.2rem] p-8 sm:p-12 lg:grid-cols-2"
      >
        <div>
          <span className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-teal-400/30 to-violet-500/30 text-4xl" aria-hidden="true">{t.icon}</span>
          <h3 className="mt-6 text-3xl font-black leading-tight sm:text-4xl">{t.title}</h3>
          <p className="mt-4 text-lg leading-9 text-slate-300">{t.body}</p>
          <ul className="mt-6 space-y-3">
            {t.points.map((p) => (
              <li key={p} className="flex items-start gap-3 font-semibold leading-7 text-slate-200">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal-400/20 text-sm font-black text-teal-300" aria-hidden="true">✓</span>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div aria-hidden="true" className="relative">
          <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-teal-400/20 to-violet-500/20 blur-xl" />
          <div className="glass relative space-y-3 rounded-[2rem] p-6">
            {t.preview.map((line, i) => (
              <p
                key={line}
                className={`msg-in rounded-2xl px-4 py-3.5 font-bold leading-7 ${i % 2 ? "ms-8 bg-gradient-to-l from-teal-400/85 to-sky-500/85 text-[#04211c]" : "me-8 bg-white/10 text-slate-100"}`}
                style={{ animationDelay: `${i * 0.16}s` }}
              >
                {line}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Honest count-up for real product numbers (digits, hours, MB, zero ads). */
export function CountUp({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el || value === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || typeof IntersectionObserver === "undefined") {
      setN(value);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver((entries) => {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - start) / 1400);
        setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return <span ref={ref}>{n}{suffix}</span>;
}

/** AI prompt chips that swap a canned, honest demo answer. */
export function AiDemo({ prompts }: { prompts: { q: string; a: string }[] }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="flex flex-wrap gap-2.5">
        {prompts.map((p, i) => (
          <button
            key={p.q}
            onClick={() => setActive(i)}
            aria-pressed={i === active}
            className={`flex min-h-[52px] items-center rounded-full px-5 font-black transition ${
              i === active
                ? "bg-gradient-to-l from-violet-400 to-sky-400 text-[#14082e] shadow-lg shadow-violet-500/30"
                : "glass text-slate-200 hover:border-violet-300/60 hover:text-violet-200"
            }`}
          >
            ✦ {p.q}
          </button>
        ))}
      </div>
      <p key={active} className="tab-panel glass mt-6 rounded-3xl border-violet-300/25 px-6 py-5 text-lg font-semibold leading-9 text-violet-50">
        {prompts[active].a}
      </p>
    </div>
  );
}
