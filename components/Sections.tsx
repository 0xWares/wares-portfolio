import { useEffect, useRef } from "react";
import { P, experience, skills, education, timeline, certs } from "@/lib/data";
import { HubSpotLogo, GoogleAnalyticsLogo, NextLogo } from "./Logos";
import Image from "next/image";
import hubxPhoto from "@/lib/media/hubx.jpeg";
import ga4Photo from "@/lib/media/ga4.jpg";

const Head = ({ n, title, lead }: { n: string; title: string; lead?: string }) => (
  <div data-reveal>
    <span className="eyebrow">{n}</span>
    <h2 className="h2">{title}</h2>
    {lead && <p className="lead">{lead}</p>}
  </div>
);

export function Experience() {
  const roleSkills = ["HubSpot CRM", "Revenue Operations", "Pipeline Management", "CRM Architecture", "Workflow Automation", "Reporting & Analytics"];
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const section = frame?.closest("section");
    if (!frame || !section) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!finePointer.matches) return;

    let raf = 0;
    const update = (x: number, y: number) => {
      frame.style.setProperty("--ex-ry", `${(x * 11).toFixed(2)}deg`);
      frame.style.setProperty("--ex-rx", `${(-y * 9).toFixed(2)}deg`);
      frame.style.setProperty("--ex-px", x.toFixed(3));
      frame.style.setProperty("--ex-py", y.toFixed(3));
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = section.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => update(x, y));
    };
    const reset = () => { cancelAnimationFrame(raf); update(0, 0); };

    section.addEventListener("pointermove", move);
    section.addEventListener("pointerleave", reset);
    return () => {
      cancelAnimationFrame(raf);
      section.removeEventListener("pointermove", move);
      section.removeEventListener("pointerleave", reset);
    };
  }, []);

  return (
    <section id="experience">
      <div className="wrap">
        <header className="experience-heading" data-reveal>
          <div>
            <span className="eyebrow">02 — Experience</span>
            <h2 className="h2">Where I'm working.</h2>
          </div>
        </header>

        <div className="experience-composition">
          <div className="experience-media" data-reveal>
            <svg className="experience-lines" viewBox="0 0 500 500" fill="none" aria-hidden="true">
              <path d="M-40 420C70 340 95 180 205 120C330 52 390 145 540-20" stroke="#FF5C35" strokeWidth="3" />
              <path d="M-55 455C72 370 135 210 245 145C360 78 430 178 560 20" stroke="#A78BFA" strokeWidth="2" />
              <path d="M-30 380C86 302 120 135 230 82C340 28 410 95 520-45" stroke="#38BDF8" strokeWidth="2" />
            </svg>
            <div className="experience-frame" ref={frameRef}>
              <Image src={hubxPhoto} alt="HubXpert workplace" width={470} height={588} sizes="(max-width: 860px) 92vw, 470px" priority />
              <div className="experience-image-overlay">
                <span>Dhaka, Bangladesh</span>
                <small>HubSpot Platinum Partner</small>
              </div>
            </div>
            <div className="experience-floating-card">
              <span className="experience-status"><i aria-hidden /> Current role</span>
              <strong>RevOps</strong>
              <small>Growth through systems</small>
            </div>
          </div>

          <div className="experience-content" data-reveal>
            {experience.map((e) => (
              <article className="experience-card" key={e.role}>
                <div className="experience-card-head">
                  <div>
                    <span className="experience-kicker">Organization</span>
                    <a className="experience-org" href={e.url} target="_blank" rel="noreferrer">{e.org}<span aria-hidden>↗</span></a>
                  </div>
                  <time>{e.when}</time>
                </div>

                <div className="experience-role-row">
                  <span className="experience-timeline-dot" aria-hidden />
                  <h3>{e.role}</h3>
                </div>

                <p className="experience-description">{e.d}</p>

                <div className="experience-responsibilities">
                  <span className="experience-kicker">Key responsibilities</span>
                  <ol>
                    {e.points.map((point, i) => (
                      <li key={point}><span>0{i + 1}</span><p>{point}</p></li>
                    ))}
                  </ol>
                </div>

                <div className="experience-tags" aria-label="Relevant skills">
                  {roleSkills.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  const sections = [
    { title: "CRM & HubSpot", index: "01", visual: "platform", groups: [["HubSpot CRM", "Sales Hub", "Marketing Hub", "Service Hub"]] },
    { title: "Revenue Operations", index: "02", visual: "revops", groups: [["CRM Architecture", "Data Hygiene"], ["Pipeline Management", "Lifecycle Stages", "Deal Stages"], ["Lead Management", "Lead Qualification", "Sales Sequences"], ["Workflow Automation", "Sales Reporting", "Revenue Forecasting"]] },
    { title: "Sales & Marketing", index: "03", visual: "sales", groups: [["Prospecting", "Lead Generation", "Sales Outreach"], ["Email Marketing", "Marketing Automation"], ["Process Optimization", "Customer Journey Mapping"]] },
    { title: "Analytics & Tracking", index: "04", visual: "analytics", groups: [["Google Analytics 4", "Google Tag Manager"], ["UTM Tracking", "Event Tracking", "Conversion Tracking"], ["Looker Studio"]] },
    { title: "Technical Background", index: "05", visual: "technical", groups: [["JavaScript", "TypeScript", "React.js", "Next.js"], ["Node.js", "Express.js"], ["MongoDB", "MySQL"]] }
  ];

  return (
    <section id="skills">
      <div className="wrap">
        <header className="skills-heading" data-reveal>
          <div>
            <span className="eyebrow">03 / SKILLS</span>
            <h2 className="h2">Tools, systems &amp;<br />capabilities.</h2>
          </div>
        </header>

        <div className="skills-wrap">
          <div className="skills-grid" data-reveal>
            {sections.map((card, i) => (
              <article className={`skill-card skill-card-${card.visual}`} key={card.title} style={{ ["--d" as string]: i }}>
                <div className="skill-card-head">
                  <span className="skill-index">{card.index}</span>
                  <span className="skill-arrow" aria-hidden>↗</span>
                </div>
                <h3>{card.title}</h3>

                <div className="skill-groups">
                  {card.groups.map((group, groupIndex) => (
                    <div className="skill-group" key={groupIndex}>
                      {card.visual === "revops" && <span className="skill-group-label">{["CRM & Data", "Pipeline & Lifecycle", "Sales Operations", "Automation & Reporting"][groupIndex]}</span>}
                      {card.visual === "sales" && <span className="skill-group-label">{["Discovery", "Marketing", "Experience"][groupIndex]}</span>}
                      {card.visual === "analytics" && <span className="skill-group-label">{["Platforms", "Tracking", "Reporting"][groupIndex]}</span>}
                      {card.visual === "technical" && <span className="skill-group-label">{["Frontend", "Backend", "Data"][groupIndex]}</span>}
                      <div className="skill-list">
                        {group.map((skill) => <span className="skill-item" key={skill}>{skill}</span>)}
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <svg className="skills-lines" viewBox="0 0 1200 180" fill="none" aria-hidden="true">
            <path d="M-40 130C120 40 260 150 420 82C590 10 720 140 900 58C1040-8 1160 52 1240 20" stroke="#FF5C35" strokeWidth="3" />
            <path d="M-60 158C110 72 280 178 450 108C610 42 760 168 930 82C1080 12 1180 80 1260 38" stroke="#A78BFA" strokeWidth="2" />
            <path d="M-20 112C140 24 300 132 470 62C640-6 780 120 960 38C1080-12 1180 34 1240 8" stroke="#38BDF8" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </section>
  );
}

export function Certifications() {
  return (
    <section id="certs">
      <div className="wrap">
        <Head n="07 — Certifications" title="Verified learning." />
        <div className="certification-list">
          {certs.map((c) => (
            <article className="certification-row" key={c.t} data-reveal>
              <div className="certification-brand">
                <span className="certification-logo"><GoogleAnalyticsLogo /></span>
                <span className="certification-status"><i aria-hidden /> Verified</span>
              </div>
              <div className="certification-main">
                <h3>{c.t}</h3>
                <p>{c.s}</p>
              </div>
              <dl className="certification-meta">
                <div><dt>Issued</dt><dd>{c.when}</dd></div>
                <div><dt>Credential ID</dt><dd>{c.id.replace("Credential ID ", "")}</dd></div>
              </dl>
              <a className="certification-link" href={c.href} target="_blank" rel="noreferrer" aria-label={`View ${c.t} credential`}>
                View <span aria-hidden>↗</span>
              </a>
            </article>
          ))}
        </div>

        <svg className="skills-lines" viewBox="0 0 1200 180" fill="none" aria-hidden="true">
          <path d="M-40 130C120 40 260 150 420 82C590 10 720 140 900 58C1040-8 1160 52 1240 20" stroke="#FF5C35" strokeWidth="3" />
          <path d="M-60 158C110 72 280 178 450 108C610 42 760 168 930 82C1080 12 1180 80 1260 38" stroke="#A78BFA" strokeWidth="2" />
          <path d="M-20 112C140 24 300 132 470 62C640-6 780 120 960 38C1080-12 1180 34 1240 8" stroke="#38BDF8" strokeWidth="2" />
        </svg>
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section id="education">
      <div className="wrap">
        <Head n="08 — Education" title="Where I studied." />
        <div className="education-list">
          {education.map((e) => (
            <article className="education-row" key={e.role} data-reveal>
              <div><h3>{e.org}</h3><p>{e.role}</p></div>
              <dl><div><dt>Study period</dt><dd>{e.when}</dd></div></dl>
            </article>
          ))}
        </div>

        <svg className="skills-lines" viewBox="0 0 1200 180" fill="none" aria-hidden="true">
          <path d="M-40 130C120 40 260 150 420 82C590 10 720 140 900 58C1040-8 1160 52 1240 20" stroke="#FF5C35" strokeWidth="3" />
          <path d="M-60 158C110 72 280 178 450 108C610 42 760 168 930 82C1080 12 1180 80 1260 38" stroke="#A78BFA" strokeWidth="2" />
          <path d="M-20 112C140 24 300 132 470 62C640-6 780 120 960 38C1080-12 1180 34 1240 8" stroke="#38BDF8" strokeWidth="2" />
        </svg>
      </div>
    </section>
  );
}

export function Timeline() {
  return (
    <section id="timeline">
      <div className="wrap">
        <Head n="09 — Timeline" title="The path so far." />
        <div className="tl" data-reveal>
          {timeline.map((t) => (
            <div className="tl-item" key={t.when}>
              <span className="when">{t.when}</span>
              <h3>{t.t}</h3>
              <small>{t.s}</small>
            </div>
          ))}
        </div>

        <svg className="skills-lines" viewBox="0 0 1200 180" fill="none" aria-hidden="true">
          <path d="M-40 130C120 40 260 150 420 82C590 10 720 140 900 58C1040-8 1160 52 1240 20" stroke="#FF5C35" strokeWidth="3" />
          <path d="M-60 158C110 72 280 178 450 108C610 42 760 168 930 82C1080 12 1180 80 1260 38" stroke="#A78BFA" strokeWidth="2" />
          <path d="M-20 112C140 24 300 132 470 62C640-6 780 120 960 38C1080-12 1180 34 1240 8" stroke="#38BDF8" strokeWidth="2" />
        </svg>
      </div>
    </section>
  );
}
