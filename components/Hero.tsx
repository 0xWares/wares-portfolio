"use client";
import { useEffect, useRef, useState } from "react";
import { P } from "@/lib/data";
import Image from "next/image";
import { GoogleAnalyticsLogo, LinkedInLogo, GmailLogo, PhoneIcon } from "./Logos";
import waresPhoto from "@/lib/media/wares.jpeg";

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

const Split = ({ text }: { text: string }) => (
  <span className="ln" aria-label={text}>
    {text.split("").map((c, i) => <span key={i} className="ch" style={{ ["--i" as string]: i }} aria-hidden>{c}</span>)}
  </span>
);

/** Subtle pointer tilt. Mouse only, off for touch and reduced motion. */
function Tilt({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const scope = (el.closest("header") as HTMLElement | null) ?? el;
    const ok = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!ok.matches) return;
    let raf = 0;
    const set = (x: number, y: number) => {
      el.style.setProperty("--ry", `${(x * 11).toFixed(2)}deg`);
      el.style.setProperty("--rx", `${(-y * 9).toFixed(2)}deg`);
      el.style.setProperty("--px", x.toFixed(3));
      el.style.setProperty("--py", y.toFixed(3));
      scope.style.setProperty("--cx", `${(-x * 14).toFixed(2)}px`);
      scope.style.setProperty("--cy", `${(-y * 14).toFixed(2)}px`);
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const x = (e.clientX / window.innerWidth) - 0.5;
      const y = (e.clientY / window.innerHeight) - 0.5;
      cancelAnimationFrame(raf); raf = requestAnimationFrame(() => set(x, y));
    };
    const leave = () => { cancelAnimationFrame(raf); set(0, 0); };
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);
  return <div ref={ref} className="tilt">{children}</div>;
}

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [live, setLive] = useState(true);

  // run float animations only while the hero is on screen; fade the scroll cue as the page scrolls
  useEffect(() => {
    const el = root.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => setLive(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    let raf = 0;
    const on = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => el.style.setProperty("--cue", String(Math.max(0, 1 - window.scrollY / (window.innerHeight * 0.35))))); };
    window.addEventListener("scroll", on, { passive: true });
    return () => { io.disconnect(); window.removeEventListener("scroll", on); cancelAnimationFrame(raf); };
  }, []);

  const toNext = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.getElementById("ribbon")?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };
  const handle = P.linkedin.split("/in/")[1]?.replace(/\//g, "") ?? "";

  return (
    <header id="top" ref={root} className={`hero ${live ? "" : "paused"}`}>
      <div className="hero-main">
        <div className="hero-copy">
          <span className="status"><i aria-hidden />Open to work · Dhaka GMT+6</span>
          <h1 className="hero-name" aria-label="Abdul Wares">
            <Split text={P.first} />
            <Split text={P.last} />
          </h1>
          <p className="sub">{P.role}. I help revenue teams run on clean data and simple systems.</p>
          <div className="cx-row">
            <a className="cx" href={P.linkedin} target="_blank" rel="noreferrer"><span className="ic"><LinkedInLogo /></span><span className="tx">LinkedIn<small>/in/{handle}</small></span><span className="ar"><Arrow /></span></a>
            <a className="cx" href="https://mail.google.com/mail/?view=cm&fs=1&to=revwares@gmail.com" target="_blank" rel="noreferrer"><span className="ic"><GmailLogo /></span><span className="tx">Gmail<small>{P.email}</small></span><span className="ar"><Arrow /></span></a>
            <a className="cx" href={`tel:${P.phone}`}><span className="ic"><PhoneIcon /></span><span className="tx">Phone<small>{P.phone}</small></span><span className="ar"><Arrow /></span></a>
          </div>
        </div>

        <div className="stage">
          <svg className="hero-lines" viewBox="0 0 700 760" fill="none" aria-hidden="true">
            <path d="M-70 620C70 520 95 330 250 245C390 168 505 232 590 92C620 43 650 18 790-35" stroke="#FF5C35" strokeWidth="3" />
            <path d="M-95 680C82 580 145 390 290 305C430 224 520 270 610 138C660 66 705 40 820-5" stroke="#A78BFA" strokeWidth="2" />
            <path d="M-45 555C76 468 125 260 274 188C416 119 500 178 562 35C592-34 646-80 760-110" stroke="#38BDF8" strokeWidth="2" />
          </svg>
          <Tilt><div className="photo"><Image src={waresPhoto} alt="Abdul Wares" width={560} height={700} sizes="(max-width: 860px) 76vw, 560px" priority /></div></Tilt>
          <div className="chip c1"><span className="full"><Image src="/logos/hubspot.jpg" alt="HubSpot" width={80} height={80} /></span><div>HubSpot<em>CRM · Sales · Ops</em></div></div>
          <div className="chip c2"><span><GoogleAnalyticsLogo /></span><div>Google Analytics<em>Certified 2026</em></div></div>
          <div className="chip c3"><span><Image src="/logos/hubxpert.png" alt="HubXpert" width={52} height={52} /></span><div>HubXpert<em>RevOps Apprentice</em></div></div>
        </div>
      </div>

      <div className="hero-foot">
        <button type="button" className="scrollcue" onClick={toNext} aria-label="Scroll to explore">
          <i className="mouse" aria-hidden /><span>Scroll to explore</span>
        </button>
      </div>
    </header>
  );
}
