"use client";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Hero from "./Hero";
import Ribbon from "./Ribbon";
import { P, stats, services } from "@/lib/data";
import { Experience, Skills, Certifications, Education, Timeline } from "./Sections";
import Image from "next/image";
import waresPhoto from "@/lib/media/wares.jpeg";

const Arrow = ({ s = 18 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

function ServiceCarousel() {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const moveRef = useRef<(direction: number) => void>(() => {});
  const indexRef = useRef(1);
  const lockRef = useRef(false);
  const settleTimer = useRef(0);
  const autoplayTimer = useRef(0);
  const [index, setIndex] = useState(1);
  const count = services.length;
  const slides = [services[count - 1], ...services, services[0]];

  useLayoutEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    if (!root || !track) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced ? 32 : 900;

    const commit = (next: number) => {
      indexRef.current = next;
      setIndex((current) => (current === next ? current : next));
    };

    const align = (next: number) => {
      const width = track.clientWidth;
      if (width < 1) return;
      const left = next * width;
      if (Math.abs(track.scrollLeft - left) > 1) {
        track.style.scrollBehavior = "auto";
        track.scrollLeft = left;
        track.style.scrollBehavior = "";
      }
      commit(next);
    };

    const settle = (force = false) => {
      const width = track.clientWidth;
      if (width < 1) {
        lockRef.current = false;
        return;
      }
      const precise = track.scrollLeft / width;
      const raw = Math.round(precise);
      if (!force && Math.abs(precise - raw) > 0.02) return;
      window.clearTimeout(settleTimer.current);
      lockRef.current = false;
      const next = raw <= 0 ? count : raw >= count + 1 ? 1 : raw;
      align(next);
    };

    const stopAutoplay = () => window.clearInterval(autoplayTimer.current);

    const startAutoplay = () => {
      stopAutoplay();
      if (reduced || document.hidden || root.matches(":hover")) return;
      autoplayTimer.current = window.setInterval(() => move(1), 5000);
    };

    const move = (direction: number, manual = false) => {
      const width = track.clientWidth;
      if (width < 1 || lockRef.current) return;
      const current = indexRef.current <= 0 ? count : indexRef.current >= count + 1 ? 1 : indexRef.current;
      const next = Math.min(count + 1, Math.max(0, current + direction));
      if (next === current) return;
      lockRef.current = true;
      commit(next);
      track.style.scrollBehavior = reduced ? "auto" : "smooth";
      track.scrollTo({ left: next * width, behavior: reduced ? "auto" : "smooth" });
      window.clearTimeout(settleTimer.current);
      settleTimer.current = window.setTimeout(() => settle(true), duration);
      if (manual) startAutoplay();
    };

    align(indexRef.current <= 0 ? count : indexRef.current >= count + 1 ? 1 : indexRef.current);

    const onResize = () => {
      if (lockRef.current) return;
      const current = indexRef.current <= 0 ? count : indexRef.current >= count + 1 ? 1 : indexRef.current;
      align(current);
    };

    const onVisibility = () => {
      if (document.hidden) stopAutoplay();
      else startAutoplay();
    };

    const resize = new ResizeObserver(onResize);
    resize.observe(track);
    const onScrollEnd = () => settle(false);
    track.addEventListener("scrollend", onScrollEnd);
    root.addEventListener("pointerenter", stopAutoplay);
    root.addEventListener("pointerleave", startAutoplay);
    document.addEventListener("visibilitychange", onVisibility);
    moveRef.current = (direction) => move(direction, true);
    startAutoplay();

    return () => {
      moveRef.current = () => {};
      resize.disconnect();
      track.removeEventListener("scrollend", onScrollEnd);
      root.removeEventListener("pointerenter", stopAutoplay);
      root.removeEventListener("pointerleave", startAutoplay);
      document.removeEventListener("visibilitychange", onVisibility);
      stopAutoplay();
      window.clearTimeout(settleTimer.current);
    };
  }, [count]);

  const moveService = (direction: number) => moveRef.current(direction);

  return (
    <div className="svc-carousel" data-reveal ref={rootRef}>
      <div className="svc-track" ref={trackRef}>
        {slides.map((s, i) => {
          const number = i === 0 ? count : i === count + 1 ? 1 : i;
          return (
            <article className="svc" key={`${s.t}-${i}`} aria-hidden={i !== index}>
              <span className="n">0{number}</span><h3>{s.t}</h3><p>{s.d}</p>
              <div className="tags">{s.tags.map((t) => <span key={t}>{t}</span>)}</div>
            </article>
          );
        })}
      </div>
      <div className="svc-controls" aria-label="Services carousel controls">
        <button type="button" onClick={() => moveService(-1)} aria-label="Previous service"><Arrow /></button>
        <button type="button" onClick={() => moveService(1)} aria-label="Next service"><Arrow /></button>
      </div>
    </div>
  );
}

function Count({ to }: { to: number }) {
  const ref = useRef<HTMLElement>(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      const t0 = performance.now(), dur = 1600;
      const tick = (t: number) => {
        const p = Math.min((t - t0) / dur, 1);
        setV(Math.round(to * (1 - Math.pow(1 - p, 4))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el); return () => io.disconnect();
  }, [to]);
  return <b ref={ref}>{v}</b>;
}

export default function Site() {
  const [done, setDone] = useState(false);
  const [pct, setPct] = useState(0);
  const [hide, setHide] = useState(false);
  const [active, setActive] = useState("");
  const [pick, setPick] = useState<string[]>([]);
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [formError, setFormError] = useState("");

  // loader
  useEffect(() => {
    document.body.classList.add("lock");
    const t0 = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min((t - t0) / 1400, 1);
      setPct(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick); else setTimeout(() => { setDone(true); document.body.classList.remove("lock"); }, 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // reveal on scroll + active nav
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.15 });
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    const so = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("section[id]").forEach((el) => so.observe(el));
    return () => { io.disconnect(); so.disconnect(); };
  }, []);

  // nav hides on scroll down
  useEffect(() => {
    let last = 0;
    const on = () => { const y = window.scrollY; setHide(y > last && y > 160); last = y; };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  // Keep navigation targets at the top below the fixed navigation bar
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.nav a[href^="#"], footer a[href^="#"]'));

    const navigate = (event: MouseEvent) => {
      const link = event.currentTarget as HTMLAnchorElement;
      const hash = link.getAttribute("href");
      if (!hash || hash === "#") return;

      const target = document.querySelector<HTMLElement>(hash);
      if (!target) return;

      event.preventDefault();
      const navOffset = window.innerWidth <= 760 ? 68 : 84;
      const anchor = target.querySelector<HTMLElement>(":scope > .wrap") ?? target;
      const top = hash === "#top" ? 0 : Math.max(0, anchor.getBoundingClientRect().top + window.scrollY - navOffset);

      window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
      window.history.replaceState(null, "", hash);
    };

    links.forEach((link) => link.addEventListener("click", navigate));
    return () => links.forEach((link) => link.removeEventListener("click", navigate));
  }, []);

  // magnetic buttons
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]"));
    const fns = els.map((el) => {
      const mv = (e: MouseEvent) => { const r = el.getBoundingClientRect(); el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.2}px,${(e.clientY - r.top - r.height / 2) * 0.3}px)`; };
      const lv = () => { el.style.transform = ""; };
      el.addEventListener("mousemove", mv); el.addEventListener("mouseleave", lv);
      return () => { el.removeEventListener("mousemove", mv); el.removeEventListener("mouseleave", lv); };
    });
    return () => fns.forEach((f) => f());
  }, []);

  const send = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);

    setFormStatus("sending");
    setFormError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: f.get("name"),
          email: f.get("email"),
          message: f.get("msg"),
          interests: pick,
        }),
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to send your message.");

      setFormStatus("success");
      setPick([]);
      form.reset();
    } catch (error) {
      console.error(error);
      setFormError(error instanceof Error ? error.message : "Unable to send your message.");
      setFormStatus("error");
    }
  };

  const nav = [["about", "About"], ["experience", "Experience"], ["skills", "Skills"], ["services", "Services"]];
  const needs = ["HubSpot setup", "Automation", "Analytics & tracking", "Something else"];

  // Global section-aware mouse follower
  useEffect(() => {
    const follower = document.querySelector<HTMLElement>(".global-cursor");
    const finePointer = window.matchMedia("(any-hover: hover) and (any-pointer: fine)");
    if (!follower || !finePointer.matches) return;

    const root = document.documentElement;
    root.classList.add("custom-cursor");

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const sectionColors: Record<string, string> = {
      top: "#F3F0E9",
      ribbon: "#FF5C35",
      about: "#FFFFFF",
      experience: "#38BDF8",
      skills: "#A78BFA",
      services: "#FF5C35",
      certs: "#5FCF91",
      education: "#38BDF8",
      timeline: "#A78BFA",
      contact: "#FF7B67",
    };

    let raf = 0;
    let visible = false;
    let hasPosition = false;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const positionFollower = (x: number, y: number) => {
      follower.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    };

    const animate = () => {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      positionFollower(cx, cy);
      raf = requestAnimationFrame(animate);
    };

    const applyTargetState = (target: Element | null) => {
      const section = target?.closest<HTMLElement>("#top, #ribbon, #about, #experience, #skills, #services, #certs, #education, #timeline, #contact");
      const sectionId = section?.id || "top";
      follower.style.setProperty("--cursor-color", sectionColors[sectionId] || "#FFFFFF");

      const textTarget = target?.closest("h1, h2, h3, h4, p, a, button, label, small, b, strong, em, li, dt, dd, time, span, input, textarea");
      follower.classList.toggle("is-large", Boolean(textTarget));
    };

    const showFollower = (x: number, y: number) => {
      tx = x;
      ty = y;
      if (!hasPosition) {
        cx = tx;
        cy = ty;
        hasPosition = true;
        positionFollower(cx, cy);
      }
      if (reduceMotion) {
        cx = tx;
        cy = ty;
        positionFollower(cx, cy);
      } else if (!visible) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(animate);
      }
      if (!visible) {
        visible = true;
        follower.classList.add("is-visible");
      }
    };

    const leave = () => {
      visible = false;
      hasPosition = false;
      follower.classList.remove("is-visible", "is-large");
      cancelAnimationFrame(raf);
    };

    const handlePointer = (event: PointerEvent) => {
      if (event.pointerType && event.pointerType !== "mouse") {
        root.classList.remove("custom-cursor");
        leave();
        return;
      }
      root.classList.add("custom-cursor");
      showFollower(event.clientX, event.clientY);
      applyTargetState(event.target instanceof Element ? event.target : null);
    };

    const handleMouse = (event: MouseEvent) => {
      root.classList.add("custom-cursor");
      showFollower(event.clientX, event.clientY);
      applyTargetState(event.target instanceof Element ? event.target : null);
    };

    const onScroll = () => {
      if (!visible || !hasPosition) return;
      applyTargetState(document.elementFromPoint(tx, ty));
    };

    window.addEventListener("pointermove", handlePointer, { passive: true });
    window.addEventListener("pointerover", handlePointer, { passive: true });
    window.addEventListener("pointerdown", handlePointer, { passive: true });
    window.addEventListener("mousemove", handleMouse, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("blur", leave);
    root.addEventListener("pointerenter", handlePointer);
    root.addEventListener("pointerleave", leave);

    return () => {
      cancelAnimationFrame(raf);
      root.classList.remove("custom-cursor");
      window.removeEventListener("pointermove", handlePointer);
      window.removeEventListener("pointerover", handlePointer);
      window.removeEventListener("pointerdown", handlePointer);
      window.removeEventListener("mousemove", handleMouse);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("blur", leave);
      root.removeEventListener("pointerenter", handlePointer);
      root.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div className={done ? "go" : ""}>
      <span className="global-cursor" aria-hidden="true" />
      <div className={`loader ${done ? "done" : ""}`} aria-hidden={done}>
        <div className="loader-profile">
          <div className="loader-photo"><Image src={waresPhoto} alt="Abdul Wares" width={160} height={160} priority /></div>
          <p>Abdul Wares</p>
        </div>
        <small>{pct}%</small>
      </div>

      <nav className={`nav ${hide ? "hide" : ""}`} aria-label="Primary">
        <a href="#top" className="logo" aria-label="Top">
          <Image src={waresPhoto} alt="" width={40} height={40} priority />
        </a>
        {nav.map(([id, l]) => <a key={id} href={`#${id}`} className={active === id ? "on" : ""}>{l}</a>)}
        <a href="#contact" className="cta">Let&apos;s talk</a>
      </nav>

      <Hero />

      <Ribbon />

      <section id="about" className="about">
        <div className="wrap">
          <div className="about-grid">
            <div data-reveal><span className="eyebrow">01 — About me</span><h2 className="h2">Technical roots. Business mindset.</h2></div>
            <div className="about-copy">
              <p data-reveal style={{ ["--d" as string]: 1 }}>I&apos;m an aspiring Revenue Operations professional with an interest in CRM systems, business automation and data analytics, backed by a full-stack development background. I&apos;m currently a RevOps &amp; HubSpot CRM Apprentice at <a href={P.orgUrl} target="_blank" rel="noreferrer" style={{ borderBottom: "1px solid var(--ink)" }}>HubXpert</a>, a HubSpot Platinum Partner agency in Dhaka.</p>
              <p data-reveal style={{ ["--d" as string]: 2 }}>I enjoy understanding how businesses operate, spotting where a process can improve, and finding practical ways to make systems more efficient, from pipeline and lifecycle design to reporting and forecasting.</p>
              <p data-reveal style={{ ["--d" as string]: 3 }}>I stay curious, keep learning, and look for practical ways to solve problems and make things work better.</p>
            </div>
          </div>
          <div className="stats-wrap">
            <div className="stats">
              {stats.map((s, i) => <div className="stat" key={i} data-reveal style={{ ["--d" as string]: i }}><Count to={s.n} /><span>{s.label}</span></div>)}
            </div>
            <svg className="about-lines" viewBox="0 0 1200 180" fill="none" aria-hidden="true">
              <path d="M-40 130C120 40 260 150 420 82C590 10 720 140 900 58C1040-8 1160 52 1240 20" stroke="#FF5C35" strokeWidth="3" />
              <path d="M-60 158C110 72 280 178 450 108C610 42 760 168 930 82C1080 12 1180 80 1260 38" stroke="#A78BFA" strokeWidth="2" />
              <path d="M-20 112C140 24 300 132 470 62C640-6 780 120 960 38C1080-12 1180 34 1240 8" stroke="#38BDF8" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </section>

      <Experience />

      <Skills />

      <section id="services">
        <div className="wrap">
          <div data-reveal><span className="eyebrow">04 — Services</span><h2 className="h2">What I can help with.</h2></div>
          <div className="services-wrap">
            <ServiceCarousel />
            <svg className="services-lines" viewBox="0 0 1200 180" fill="none" aria-hidden="true">
              <path d="M-40 130C120 40 260 150 420 82C590 10 720 140 900 58C1040-8 1160 52 1240 20" stroke="#FF5C35" strokeWidth="3" />
              <path d="M-60 158C110 72 280 178 450 108C610 42 760 168 930 82C1080 12 1180 80 1260 38" stroke="#A78BFA" strokeWidth="2" />
              <path d="M-20 112C140 24 300 132 470 62C640-6 780 120 960 38C1080-12 1180 34 1240 8" stroke="#38BDF8" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </section>

      <Certifications />

      <Education />

      <Timeline />

      <section id="contact" className="contact">
        <div className="wrap">
          <span className="eyebrow">10 — Contact</span>
          <h2 data-reveal>Let&apos;s connect</h2>
          <div className="c-grid">
            <div data-reveal>
              <div className="me">
                <Image className="me-photo" src={waresPhoto} alt="Md Abdul Wares" width={48} height={48} priority />
                <div>Md Abdul Wares<small>Usually replies within 24 hours</small></div>
              </div>
              <p>Have a CRM that needs structure, a pipeline that leaks, or a team that wants better reporting? Tell me a little about it and I&apos;ll get back with ideas.</p>
              <div className="links">
                <a href={P.linkedin} target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a>
                <a href={P.github} target="_blank" rel="noreferrer">GitHub <span>↗</span></a>
                <a href={P.whatsapp} target="_blank" rel="noreferrer">WhatsApp <span>↗</span></a>
                <a href={`mailto:${P.email}`}>{P.email} <span>↗</span></a>
              </div>
            </div>
            <form onSubmit={send} data-reveal style={{ ["--d" as string]: 1 }}>
              <span className="lbl">I need help with</span>
              <div className="chips">
                {needs.map((n) => <button type="button" key={n} aria-pressed={pick.includes(n)} onClick={() => setPick((p) => p.includes(n) ? p.filter((x) => x !== n) : [...p, n])}>{n}</button>)}
              </div>
              <label className="f"><span className="lbl">Your name</span><input name="name" required placeholder="Jane Cooper" /></label>
              <label className="f"><span className="lbl">Email</span><input name="email" type="email" required placeholder="jane@company.com" /></label>
              <label className="f"><span className="lbl">Project details</span><textarea name="msg" rows={4} required placeholder="What are you working on?" /></label>
              <button className="btn" type="submit" data-magnetic disabled={formStatus === "sending"}>
                {formStatus === "sending" ? "Sending…" : "Send message"} <Arrow />
              </button>
              {formStatus === "success" && <p className="form-status success" role="status">Thanks — your message has been sent.</p>}
              {formStatus === "error" && <p className="form-status error" role="alert">{formError || "Sorry, your message could not be sent. Please try again."}</p>}
            </form>
          </div>
          <footer><span>© 2026 Md Abdul Wares · RevOps &amp; HubSpot CRM</span><a href="#top">Back to top ↑</a></footer>
        </div>
      </section>
    </div>
  );
}
