"use client";

import { useEffect, useRef, useCallback } from "react";
import Link from "next/link";

const TOTAL_SLIDES = 10;

// Direct DOM helpers — no React state during scroll, exactly like cyber-snake.html
function updateProgressDOM(bar: HTMLDivElement | null, dotsContainer: HTMLElement | null, index: number) {
  const pct = (index / Math.max(1, TOTAL_SLIDES - 1)) * 100;
  if (bar) bar.style.width = pct + "%";
  if (dotsContainer) {
    dotsContainer.querySelectorAll(".nav-dot").forEach((d, i) => d.classList.toggle("active", i === index));
  }
}

function createNavDots(container: HTMLElement, onClick: (i: number) => void) {
  for (let i = 0; i < TOTAL_SLIDES; i++) {
    const dot = document.createElement("button");
    dot.className = "nav-dot";
    dot.setAttribute("aria-label", `Slide ${i + 1}`);
    dot.addEventListener("click", () => onClick(i));
    container.appendChild(dot);
  }
}

const PRESENTATION_CSS = `
:root {
  --bg: #0d1117; --bg-elevated: #161b22; --bg-card: #1c2128;
  --green: #39d353; --green-dim: #1b5e20; --green-glow: rgba(57,211,83,0.25);
  --text: #c9d1d9; --muted: #8b949e; --border: rgba(57,211,83,0.12);
  --font: 'JetBrains Mono', monospace;
  --title-size: clamp(2rem, 6vw, 4.5rem);
  --h2-size: clamp(1.25rem, 3.5vw, 2.25rem);
  --h3-size: clamp(1rem, 2.2vw, 1.5rem);
  --body-size: clamp(0.75rem, 1.4vw, 1rem);
  --small-size: clamp(0.65rem, 1vw, 0.8rem);
  --slide-padding: clamp(1.5rem, 4vw, 4rem);
  --content-gap: clamp(0.75rem, 2vw, 1.5rem);
}

html { overflow-x: hidden; }
.slide {
  min-height: 100vh; min-height: 100dvh;
  display: flex; flex-direction: column; position: relative;
}
.slide-content {
  flex: 1; display: flex; flex-direction: column; justify-content: center;
  padding: var(--slide-padding);
}
img { max-width: 100%; max-height: min(50vh, 400px); object-fit: contain; }

@media (max-height: 700px) {
  :root { --slide-padding: clamp(0.75rem, 3vw, 2rem); --title-size: clamp(1.5rem, 5vw, 2.8rem); --h2-size: clamp(1rem, 3vw, 1.6rem); }
}
@media (max-height: 600px) {
  :root { --slide-padding: clamp(0.5rem, 2.5vw, 1.5rem); --title-size: clamp(1.25rem, 4vw, 2.2rem); --body-size: clamp(0.65rem, 1.2vw, 0.85rem); }
  .nav-dots, .keyboard-hint { display: none; }
}
@media (max-height: 500px) {
  :root { --slide-padding: clamp(0.4rem, 2vw, 1rem); --title-size: clamp(1rem, 3.5vw, 1.5rem); }
}

* { box-sizing: border-box; }
body {
  background: var(--bg) !important; color: var(--text) !important;
  font-family: var(--font) !important; font-weight: 400 !important; font-size: var(--body-size) !important;
}

.grid-bg {
  position: absolute; inset: 0; opacity: 0.04;
  background-image: linear-gradient(rgba(57,211,83,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(57,211,83,0.3) 1px, transparent 1px);
  background-size: 40px 40px;
}
.glow-accent {
  position: absolute; width: 250px; height: 250px; border-radius: 50%;
  background: var(--green); filter: blur(100px); opacity: 0.05;
}

h1 { font-family: var(--font); font-weight: 700; font-size: var(--title-size); line-height: 1.1; color: var(--green); }
h2 { font-family: var(--font); font-weight: 700; font-size: var(--h2-size); line-height: 1.2; color: var(--green); }
h3 { font-family: var(--font); font-weight: 500; font-size: var(--h3-size); line-height: 1.3; color: var(--text); }
.prompt { color: var(--green); font-size: var(--small-size); }
.prompt::before { content: '$ '; color: var(--muted); }
.muted { color: var(--muted); }
.green { color: var(--green); }
.tag {
  display: inline-block; font-size: var(--small-size); color: var(--green);
  border: 1px solid var(--border); border-radius: 4px;
  padding: clamp(3px, 0.4vw, 5px) clamp(8px, 1vw, 12px);
  white-space: nowrap;
}
.card {
  background: var(--bg-card); border: 1px solid var(--border); border-radius: 8px;
  padding: clamp(16px, 2.5vw, 24px);
}
.accent-line { border-left: 3px solid var(--green); padding-left: clamp(12px, 1.5vw, 20px); }
.number {
  font-weight: 700; font-size: clamp(1.8rem, 3.5vw, 2.8rem);
  color: var(--green); line-height: 1; opacity: 0.7;
}

.grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: var(--content-gap); }
.grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--content-gap); }
.grid-4 { display: grid; grid-template-columns: repeat(4, 1fr); gap: var(--content-gap); }
@media (max-width: 768px) { .grid-2, .grid-3, .grid-4 { grid-template-columns: 1fr; } }

.reveal {
  opacity: 0; transform: translateY(16px);
  transition: opacity 0.5s cubic-bezier(.2,.8,.2,1), transform 0.5s cubic-bezier(.2,.8,.2,1);
}
.slide.visible .reveal { opacity: 1; transform: translateY(0); }
.reveal:nth-child(1) { transition-delay: 0.05s; }
.reveal:nth-child(2) { transition-delay: 0.15s; }
.reveal:nth-child(3) { transition-delay: 0.25s; }
.reveal:nth-child(4) { transition-delay: 0.35s; }
.reveal:nth-child(5) { transition-delay: 0.45s; }
.reveal:nth-child(6) { transition-delay: 0.55s; }
.reveal:nth-child(7) { transition-delay: 0.65s; }
.reveal:nth-child(8) { transition-delay: 0.75s; }

.cursor-blink::after {
  content: '█'; color: var(--green); animation: blink 1s steps(1) infinite; margin-left: 2px;
}
@keyframes blink { 0%, 49% { opacity: 1; } 50%, 100% { opacity: 0; } }
@keyframes pulse-glow {
  0%, 100% { box-shadow: 0 0 8px var(--green-glow); }
  50% { box-shadow: 0 0 20px var(--green-glow), 0 0 40px var(--green-glow); }
}
.glow-pulse { animation: pulse-glow 3s ease-in-out infinite; }

.progress-bar {
  position: fixed; top: 0; left: 0; height: 3px; background: var(--green);
  z-index: 10000; transition: width 0.3s ease; box-shadow: 0 0 10px var(--green-glow);
}
.nav-dots {
  position: fixed; right: clamp(12px, 2vw, 20px); top: 50%; transform: translateY(-50%);
  display: flex; flex-direction: column; gap: 10px; z-index: 10000;
}
.nav-dot {
  width: 8px; height: 8px; border-radius: 50%; background: var(--muted);
  cursor: pointer; transition: background 0.3s, transform 0.3s; border: none;
}
.nav-dot.active { background: var(--green); transform: scale(1.5); box-shadow: 0 0 8px var(--green-glow); }
.keyboard-hint {
  position: fixed; bottom: clamp(8px, 1.5vh, 16px); left: 50%; transform: translateX(-50%);
  font-size: var(--small-size); color: var(--muted); z-index: 10000; opacity: 0.6;
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.2s !important; }
  html { scroll-behavior: auto; }
  .reveal { opacity: 1; transform: none; }
}
`;

export default function LandingPage() {
  const currentRef = useRef(0);
  const progressRef = useRef<HTMLDivElement>(null);
  const navDotsRef = useRef<HTMLElement>(null);

  const goTo = useCallback((index: number) => {
    if (index < 0 || index >= TOTAL_SLIDES) return;
    document.getElementById(`s${index + 1}`)?.scrollIntoView({ behavior: "smooth" });
  }, []);

  // IntersectionObserver for reveal animations + progress tracking (direct DOM, no re-render)
  useEffect(() => {
    const bar = progressRef.current;
    const dots = navDotsRef.current;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            const slides = document.querySelectorAll(".slide");
            const idx = Array.from(slides).indexOf(entry.target);
            if (idx >= 0) {
              currentRef.current = idx;
              updateProgressDOM(bar, dots, idx);
            }
          }
        });
      },
      { threshold: 0.5 }
    );
    document.querySelectorAll(".slide").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Create nav dots once (direct DOM, like original)
  useEffect(() => {
    if (!navDotsRef.current) return;
    createNavDots(navDotsRef.current, goTo);
    updateProgressDOM(progressRef.current, navDotsRef.current, 0);
  }, [goTo]);

  // Keyboard navigation
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const c = currentRef.current;
      if (e.key === "ArrowDown" || e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        goTo(Math.min(TOTAL_SLIDES - 1, c + 1));
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        goTo(Math.max(0, c - 1));
      } else if (e.key === "PageDown") {
        e.preventDefault();
        goTo(Math.min(TOTAL_SLIDES - 1, c + 1));
      } else if (e.key === "PageUp") {
        e.preventDefault();
        goTo(Math.max(0, c - 1));
      } else if (e.key === "Home") {
        e.preventDefault();
        goTo(0);
      } else if (e.key === "End") {
        e.preventDefault();
        goTo(TOTAL_SLIDES - 1);
      }
    };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [goTo]);

  // Touch navigation
  useEffect(() => {
    let touchStartY = 0;
    const touchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };
    const touchEnd = (e: TouchEvent) => {
      const diff = touchStartY - e.changedTouches[0].clientY;
      if (Math.abs(diff) > 50) {
        const c = currentRef.current;
        if (diff > 0) goTo(Math.min(TOTAL_SLIDES - 1, c + 1));
        else goTo(Math.max(0, c - 1));
      }
    };
    document.addEventListener("touchstart", touchStart, { passive: true });
    document.addEventListener("touchend", touchEnd);
    return () => {
      document.removeEventListener("touchstart", touchStart);
      document.removeEventListener("touchend", touchEnd);
    };
  }, [goTo]);

  return (
    <>
      {/* Page-specific styles — scoped to component lifecycle, cleaned up on unmount */}
      <style>{PRESENTATION_CSS}</style>

      {/* Scan line overlay (replaces body::after) */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 9999,
          background:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(57,211,83,0.015) 2px, rgba(57,211,83,0.015) 4px)",
        }}
      />

      {/* Progress bar — updated via direct DOM, no React re-render */}
      <div className="progress-bar" ref={progressRef} />

      {/* Nav dots — created and updated via direct DOM, no React re-render */}
      <nav className="nav-dots" ref={navDotsRef} />

      <div className="keyboard-hint">▲▼ or scroll to navigate · Space for next</div>

      {/* ================================================================
           SLIDE 1 — Cover
           ================================================================ */}
      <section className="slide" id="s1">
        <div className="grid-bg" />
        <div
          className="glow-accent"
          style={{ top: "50%", left: "50%", transform: "translate(-50%,-50%)" }}
        />
        <div
          className="slide-content"
          style={{ alignItems: "center", textAlign: "center", position: "relative", zIndex: 1 }}
        >
          <div className="prompt reveal">
            npx create-next-app cyber-snake<span className="cursor-blink" />
          </div>
          <div style={{ height: "clamp(16px,3vh,28px)" }} />
          <h1 className="reveal">$ cyber-snake</h1>
          <div style={{ height: "clamp(12px,2vh,20px)" }} />
          <p
            className="reveal muted"
            style={{ maxWidth: 600, fontSize: "var(--body-size)", lineHeight: 1.5 }}
          >
            A cyber-cartoon snake arcade — polished frontend engineering with Next.js,
            React, TypeScript, 4 themes, and full mobile support.
          </p>
          <div style={{ height: "clamp(20px,3vh,32px)" }} />
          <div
            className="reveal"
            style={{
              display: "flex",
              gap: "clamp(8px,1.5vw,16px)",
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            <span className="tag">shadcn/ui</span>
            <span className="tag">Motion</span>
            <span className="tag">Zustand</span>
            <span className="tag">4 themes</span>
            <span className="tag">i18n EN/中文</span>
            <span className="tag">open source</span>
          </div>
        </div>
      </section>

      {/* ================================================================
           SLIDE 2 — What is Cyber Snake
           ================================================================ */}
      <section className="slide" id="s2">
        <div className="grid-bg" />
        <div className="slide-content" style={{ position: "relative", zIndex: 1 }}>
          <div className="prompt reveal">$ cat README.md | head -3</div>
          <div style={{ height: "clamp(12px,2vh,20px)" }} />
          <h2 className="reveal">What is Cyber Snake</h2>
          <div style={{ height: "clamp(20px,3vh,32px)" }} />
          <div className="grid-3">
            <div className="card reveal">
              <div className="number">01</div>
              <h3 style={{ margin: "clamp(8px,1vh,12px) 0" }}>Modern Snake</h3>
              <p className="muted" style={{ fontSize: "var(--small-size)", lineHeight: 1.5 }}>
                A complete web-based snake arcade. Not a demo — a polished product with 4
                themes, bilingual UI, and full mobile support.
              </p>
            </div>
            <div className="card reveal">
              <div className="number">02</div>
              <h3 style={{ margin: "clamp(8px,1vh,12px) 0" }}>Production Grade</h3>
              <p className="muted" style={{ fontSize: "var(--small-size)", lineHeight: 1.5 }}>
                Built with Next.js, React, TypeScript, Tailwind CSS, shadcn/ui, Motion,
                and Zustand — a showcase of modern frontend engineering.
              </p>
            </div>
            <div className="card reveal">
              <div className="number">03</div>
              <h3 style={{ margin: "clamp(8px,1vh,12px) 0" }}>Delightful UX</h3>
              <p className="muted" style={{ fontSize: "var(--small-size)", lineHeight: 1.5 }}>
                Smooth animations, reduced-motion respect, theme persistence, FOUC
                prevention, high-score tracking.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
           SLIDE 3 — How to Play
           ================================================================ */}
      <section className="slide" id="s3">
        <div className="grid-bg" />
        <div className="slide-content" style={{ position: "relative", zIndex: 1 }}>
          <div className="prompt reveal">$ cat GAMEPLAY.md</div>
          <div style={{ height: "clamp(12px,2vh,20px)" }} />
          <h2 className="reveal">How to Play</h2>
          <p
            className="reveal muted"
            style={{ marginTop: "clamp(8px,1vh,12px)", fontSize: "var(--small-size)" }}
          >
            Eat. Grow. Wrap. Think ahead.
          </p>
          <div style={{ height: "clamp(20px,3vh,32px)" }} />
          {/* CORE RULE */}
          <div
            className="card reveal accent-line"
            style={{
              marginBottom: "clamp(12px,2vh,20px)",
              background: "var(--bg-elevated)",
              borderColor: "rgba(57,211,83,0.2)",
            }}
          >
            <span
              className="green"
              style={{ fontWeight: 700, fontSize: "var(--small-size)", letterSpacing: "0.1em" }}
            >
              {"// CORE RULE"}
            </span>
            <p className="muted" style={{ marginTop: 6, fontSize: "var(--small-size)", lineHeight: 1.5 }}>
              Eat food to grow and score points. But every bite makes the snake longer —
              and harder to control.
            </p>
          </div>
          {/* 4 Rules */}
          <div className="grid-2">
            <div
              className="reveal accent-line"
              style={{ padding: "clamp(8px,1.2vw,12px) clamp(12px,1.5vw,20px)" }}
            >
              <span className="green" style={{ fontWeight: 700 }}>
                01&nbsp;&nbsp;Eat Food
              </span>
              <span className="muted" style={{ fontSize: "var(--small-size)" }}>
                {" "}
                — Yellow food gives points. Each bite grows the snake.
              </span>
            </div>
            <div
              className="reveal accent-line"
              style={{ padding: "clamp(8px,1.2vw,12px) clamp(12px,1.5vw,20px)" }}
            >
              <span className="green" style={{ fontWeight: 700 }}>
                02&nbsp;&nbsp;Avoid Tail
              </span>
              <span className="muted" style={{ fontSize: "var(--small-size)" }}>
                {" "}
                — Don&apos;t crash into yourself. One wrong turn ends the game.
              </span>
            </div>
            <div
              className="reveal accent-line"
              style={{ padding: "clamp(8px,1.2vw,12px) clamp(12px,1.5vw,20px)" }}
            >
              <span className="green" style={{ fontWeight: 700 }}>
                03&nbsp;&nbsp;Wrap Walls
              </span>
              <span className="muted" style={{ fontSize: "var(--small-size)" }}>
                {" "}
                — Exit one side, enter the other. No dead ends.
              </span>
            </div>
            <div
              className="reveal accent-line"
              style={{ padding: "clamp(8px,1.2vw,12px) clamp(12px,1.5vw,20px)" }}
            >
              <span className="green" style={{ fontWeight: 700 }}>
                04&nbsp;&nbsp;No U-Turn
              </span>
              <span className="muted" style={{ fontSize: "var(--small-size)" }}>
                {" "}
                — No instant 180° reverse. Think ahead.
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
           SLIDE 4 — Control Experience
           ================================================================ */}
      <section className="slide" id="s4">
        <div className="grid-bg" />
        <div className="slide-content" style={{ position: "relative", zIndex: 1 }}>
          <div className="prompt reveal">$ ls /dev/input/</div>
          <div style={{ height: "clamp(12px,2vh,20px)" }} />
          <h2 className="reveal">Control Experience</h2>
          <p
            className="reveal muted"
            style={{ marginTop: "clamp(8px,1vh,12px)", fontSize: "var(--small-size)" }}
          >
            {"// One snake. Three ways to move."}
          </p>
          <div style={{ height: "clamp(20px,3vh,32px)" }} />
          <div className="grid-3">
            <div className="card reveal">
              <div className="number" style={{ fontSize: "clamp(1.2rem,2vw,1.6rem)" }}>
                ⌨
              </div>
              <h3 style={{ margin: "clamp(6px,1vh,10px) 0" }}>Keyboard</h3>
              <p className="muted" style={{ fontSize: "var(--small-size)" }}>
                Arrow Keys / W A S D<br />
                Desktop friendly
              </p>
            </div>
            <div className="card reveal">
              <div className="number" style={{ fontSize: "clamp(1.2rem,2vw,1.6rem)" }}>
                👆
              </div>
              <h3 style={{ margin: "clamp(6px,1vh,10px) 0" }}>Touch Swipe</h3>
              <p className="muted" style={{ fontSize: "var(--small-size)" }}>
                Swipe direction<br />
                Mobile & tablet
              </p>
            </div>
            <div className="card reveal">
              <div className="number" style={{ fontSize: "clamp(1.2rem,2vw,1.6rem)" }}>
                🎮
              </div>
              <h3 style={{ margin: "clamp(6px,1vh,10px) 0" }}>D-Pad</h3>
              <p className="muted" style={{ fontSize: "var(--small-size)" }}>
                3×3 direction pad<br />
                Tap to turn
              </p>
            </div>
          </div>
          <div
            className="reveal muted"
            style={{
              marginTop: "clamp(16px,3vh,28px)",
              textAlign: "center",
              fontSize: "var(--small-size)",
            }}
          >
            <span className="green">$</span> Desktop, mobile, and touch-first — all powered
            by the same TypeScript engine.
          </div>
        </div>
      </section>

      {/* ================================================================
           SLIDE 5 — Theme System
           ================================================================ */}
      <section className="slide" id="s5">
        <div className="grid-bg" />
        <div className="slide-content" style={{ position: "relative", zIndex: 1 }}>
          <div className="prompt reveal">$ ls themes/</div>
          <div style={{ height: "clamp(12px,2vh,20px)" }} />
          <h2 className="reveal">4 Built-in Themes</h2>
          <div style={{ height: "clamp(20px,3vh,32px)" }} />
          <div className="grid-4">
            <div className="card reveal">
              <span className="green" style={{ fontSize: "var(--small-size)", fontWeight: 700 }}>
                neon
              </span>
              <div
                style={{ marginTop: "clamp(8px,1vh,12px)", display: "flex", gap: 6 }}
              >
                <span
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    background: "#39ff14",
                    boxShadow: "0 0 6px #39ff1488",
                  }}
                />
                <span
                  style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff6bcb" }}
                />
                <span
                  style={{ width: 12, height: 12, borderRadius: "50%", background: "#00d4ff" }}
                />
              </div>
              <p
                className="muted"
                style={{ fontSize: "0.7rem", marginTop: 8, lineHeight: 1.4 }}
              >
                Dark arcade floor, neon green snake, glowing food.
              </p>
            </div>
            <div className="card reveal">
              <span className="green" style={{ fontSize: "var(--small-size)", fontWeight: 700 }}>
                apple
              </span>
              <div
                style={{ marginTop: "clamp(8px,1vh,12px)", display: "flex", gap: 6 }}
              >
                <span
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    background: "#f5f5f7",
                    border: "1px solid #ddd",
                  }}
                />
                <span
                  style={{ width: 12, height: 12, borderRadius: "50%", background: "#86868b" }}
                />
                <span
                  style={{ width: 12, height: 12, borderRadius: "50%", background: "#0071e3" }}
                />
              </div>
              <p
                className="muted"
                style={{ fontSize: "0.7rem", marginTop: 8, lineHeight: 1.4 }}
              >
                Clean, minimal, soft gradients. iPhone-era elegance.
              </p>
            </div>
            <div className="card reveal">
              <span className="green" style={{ fontSize: "var(--small-size)", fontWeight: 700 }}>
                cursor
              </span>
              <div
                style={{ marginTop: "clamp(8px,1vh,12px)", display: "flex", gap: 6 }}
              >
                <span
                  style={{ width: 12, height: 12, borderRadius: "50%", background: "#cc785c" }}
                />
                <span
                  style={{ width: 12, height: 12, borderRadius: "50%", background: "#5db8a6" }}
                />
                <span
                  style={{ width: 12, height: 12, borderRadius: "50%", background: "#3d3d3a" }}
                />
              </div>
              <p
                className="muted"
                style={{ fontSize: "0.7rem", marginTop: 8, lineHeight: 1.4 }}
              >
                AI-native dark theme, warm coral accents. Built for Claude Code.
              </p>
            </div>
            <div className="card reveal">
              <span className="green" style={{ fontSize: "var(--small-size)", fontWeight: 700 }}>
                anthropic
              </span>
              <div
                style={{ marginTop: "clamp(8px,1vh,12px)", display: "flex", gap: 6 }}
              >
                <span
                  style={{ width: 12, height: 12, borderRadius: "50%", background: "#cc785c" }}
                />
                <span
                  style={{
                    width: 12,
                    height: 12,
                    borderRadius: "50%",
                    background: "#faf9f5",
                    border: "1px solid #e6dfd8",
                  }}
                />
                <span
                  style={{ width: 12, height: 12, borderRadius: "50%", background: "#141413" }}
                />
              </div>
              <p
                className="muted"
                style={{ fontSize: "0.7rem", marginTop: 8, lineHeight: 1.4 }}
              >
                Warm cream canvas, serif-inspired. Claude brand aesthetic.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
           SLIDE 6 — Product Details
           ================================================================ */}
      <section className="slide" id="s6">
        <div className="grid-bg" />
        <div className="slide-content" style={{ position: "relative", zIndex: 1 }}>
          <div className="prompt reveal">$ cat package.json | grep features</div>
          <div style={{ height: "clamp(12px,2vh,20px)" }} />
          <h2 className="reveal">Product Details</h2>
          <div style={{ height: "clamp(20px,3vh,32px)" }} />
          <div className="grid-3">
            <div className="card reveal">
              <span className="green" style={{ fontWeight: 700 }}>
                💾 High Score
              </span>
              <p className="muted" style={{ fontSize: "var(--small-size)", marginTop: 6 }}>
                localStorage persistence across sessions
              </p>
            </div>
            <div className="card reveal">
              <span className="green" style={{ fontWeight: 700 }}>
                🌐 Bilingual
              </span>
              <p className="muted" style={{ fontSize: "var(--small-size)", marginTop: 6 }}>
                EN / 中文 toggle with persistence
              </p>
            </div>
            <div className="card reveal">
              <span className="green" style={{ fontWeight: 700 }}>
                🎨 Theme Persist
              </span>
              <p className="muted" style={{ fontSize: "var(--small-size)", marginTop: 6 }}>
                No FOUC on page reload
              </p>
            </div>
            <div className="card reveal">
              <span className="green" style={{ fontWeight: 700 }}>
                ♿ A11y
              </span>
              <p className="muted" style={{ fontSize: "var(--small-size)", marginTop: 6 }}>
                Respects prefers-reduced-motion
              </p>
            </div>
            <div className="card reveal">
              <span className="green" style={{ fontWeight: 700 }}>
                📱 Responsive
              </span>
              <p className="muted" style={{ fontSize: "var(--small-size)", marginTop: 6 }}>
                Mobile / tablet / desktop ready
              </p>
            </div>
            <div className="card reveal">
              <span className="green" style={{ fontWeight: 700 }}>
                🎯 Difficulty
              </span>
              <p className="muted" style={{ fontSize: "var(--small-size)", marginTop: 6 }}>
                Easy / Medium / Hard modes
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
           SLIDE 7 — Architecture
           ================================================================ */}
      <section className="slide" id="s7">
        <div className="grid-bg" />
        <div className="slide-content" style={{ position: "relative", zIndex: 1 }}>
          <div className="prompt reveal">$ tree src/ --depth 2</div>
          <div style={{ height: "clamp(12px,2vh,20px)" }} />
          <h2 className="reveal">Three-Layer Architecture</h2>
          <p
            className="reveal muted"
            style={{ marginTop: "clamp(8px,1vh,12px)", fontSize: "var(--small-size)" }}
          >
            {"// Game engine is pure TypeScript — fully decoupled from UI"}
          </p>
          <div style={{ height: "clamp(24px,4vh,36px)" }} />
          <div style={{ display: "flex", flexDirection: "column", gap: "clamp(12px,2vh,20px)" }}>
            <div className="card reveal accent-line">
              <span className="green" style={{ fontWeight: 700 }}>
                UI Layer
              </span>
              <span
                className="muted"
                style={{ fontSize: "var(--small-size)", marginLeft: "clamp(8px,1.5vw,16px)" }}
              >
                React components · hooks · shadcn/ui · Motion · Tailwind
              </span>
            </div>
            <div
              className="reveal muted"
              style={{ textAlign: "center", fontSize: "clamp(1rem,1.5vw,1.3rem)", padding: "4px 0" }}
            >
              │
            </div>
            <div className="card reveal accent-line">
              <span className="green" style={{ fontWeight: 700 }}>
                State Layer
              </span>
              <span
                className="muted"
                style={{ fontSize: "var(--small-size)", marginLeft: "clamp(8px,1.5vw,16px)" }}
              >
                Zustand store — game state · theme · language · difficulty · high scores
              </span>
            </div>
            <div
              className="reveal muted"
              style={{ textAlign: "center", fontSize: "clamp(1rem,1.5vw,1.3rem)", padding: "4px 0" }}
            >
              │
            </div>
            <div className="card reveal accent-line">
              <span className="green" style={{ fontWeight: 700 }}>
                Engine Layer
              </span>
              <span
                className="muted"
                style={{ fontSize: "var(--small-size)", marginLeft: "clamp(8px,1.5vw,16px)" }}
              >
                Pure TypeScript — snake logic · collision detection · food spawning · scoring
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
           SLIDE 8 — Tech Stack
           ================================================================ */}
      <section className="slide" id="s8">
        <div className="grid-bg" />
        <div className="slide-content" style={{ position: "relative", zIndex: 1 }}>
          <div className="prompt reveal">$ cat package.json | grep dependencies</div>
          <div style={{ height: "clamp(12px,2vh,20px)" }} />
          <h2 className="reveal">Tech Inventory</h2>
          <div style={{ height: "clamp(20px,3vh,32px)" }} />
          <div className="grid-4">
            <div className="card reveal" style={{ textAlign: "center" }}>
              <span className="green" style={{ fontWeight: 700, fontSize: "var(--h3-size)" }}>
                ▲
              </span>
              <p style={{ marginTop: 8, fontSize: "var(--small-size)" }}>Next.js</p>
            </div>
            <div className="card reveal" style={{ textAlign: "center" }}>
              <span className="green" style={{ fontWeight: 700, fontSize: "var(--h3-size)" }}>
                ⚛
              </span>
              <p style={{ marginTop: 8, fontSize: "var(--small-size)" }}>React</p>
            </div>
            <div className="card reveal" style={{ textAlign: "center" }}>
              <span style={{ color: "#3178c6", fontWeight: 700, fontSize: "var(--h3-size)" }}>
                TS
              </span>
              <p style={{ marginTop: 8, fontSize: "var(--small-size)" }}>TypeScript</p>
            </div>
            <div className="card reveal" style={{ textAlign: "center" }}>
              <span style={{ color: "#38bdf8", fontWeight: 700, fontSize: "var(--h3-size)" }}>
                ◇
              </span>
              <p style={{ marginTop: 8, fontSize: "var(--small-size)" }}>Tailwind</p>
            </div>
            <div className="card reveal" style={{ textAlign: "center" }}>
              <span className="green" style={{ fontWeight: 700, fontSize: "var(--h3-size)" }}>
                □
              </span>
              <p style={{ marginTop: 8, fontSize: "var(--small-size)" }}>shadcn/ui</p>
            </div>
            <div className="card reveal" style={{ textAlign: "center" }}>
              <span style={{ color: "#cc348d", fontWeight: 700, fontSize: "var(--h3-size)" }}>
                ●
              </span>
              <p style={{ marginTop: 8, fontSize: "var(--small-size)" }}>Motion</p>
            </div>
            <div className="card reveal" style={{ textAlign: "center" }}>
              <span style={{ color: "#ffc700", fontWeight: 700, fontSize: "var(--h3-size)" }}>
                ◆
              </span>
              <p style={{ marginTop: 8, fontSize: "var(--small-size)" }}>Zustand</p>
            </div>
            <div className="card reveal" style={{ textAlign: "center" }}>
              <span style={{ color: "#a570ff", fontWeight: 700, fontSize: "var(--h3-size)" }}>
                ◇
              </span>
              <p style={{ marginTop: 8, fontSize: "var(--small-size)" }}>lucide-react</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
           SLIDE 9 — Why This Matters
           ================================================================ */}
      <section className="slide" id="s9">
        <div className="grid-bg" />
        <div className="slide-content" style={{ position: "relative", zIndex: 1 }}>
          <div className="prompt reveal">$ git log --oneline | wc -l</div>
          <div style={{ height: "clamp(12px,2vh,20px)" }} />
          <h2 className="reveal">Why This Matters</h2>
          <div style={{ height: "clamp(20px,3vh,32px)" }} />
          <div className="grid-3">
            <div className="card reveal">
              <div className="number">🏆</div>
              <h3 style={{ margin: "clamp(8px,1vh,12px) 0" }}>
                Small Game,
                <br />
                Big Engineering
              </h3>
              <p className="muted" style={{ fontSize: "var(--small-size)", lineHeight: 1.5 }}>
                A snake game that demonstrates systematic frontend thinking — architecture,
                state, i18n, a11y, responsive.
              </p>
            </div>
            <div className="card reveal">
              <div className="number">🔧</div>
              <h3 style={{ margin: "clamp(8px,1vh,12px) 0" }}>
                AI Agent +
                <br />
                Productization
              </h3>
              <p className="muted" style={{ fontSize: "var(--small-size)", lineHeight: 1.5 }}>
                Built with AI-assisted development, refined with DESIGN.md constraints and
                review workflow.
              </p>
            </div>
            <div className="card reveal">
              <div className="number">📖</div>
              <h3 style={{ margin: "clamp(8px,1vh,12px) 0" }}>
                Learnable,
                <br />
                Forkable
              </h3>
              <p className="muted" style={{ fontSize: "var(--small-size)", lineHeight: 1.5 }}>
                Open source, well-structured, documented. A reference for complete frontend
                product development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
           SLIDE 10 — Try It Now
           ================================================================ */}
      <section className="slide" id="s10">
        <div className="grid-bg" />
        <div
          className="glow-accent"
          style={{
            top: "50%",
            left: "50%",
            transform: "translate(-50%,-50%)",
            width: 350,
            height: 350,
          }}
        />
        <div
          className="slide-content"
          style={{ alignItems: "center", textAlign: "center", position: "relative", zIndex: 1 }}
        >
          <div className="prompt reveal">$ open https://cyber-snake-psi.vercel.app</div>
          <div style={{ height: "clamp(20px,3vh,32px)" }} />
          <h1 className="reveal" style={{ fontSize: "clamp(1.8rem,5vw,3.5rem)" }}>
            Play. Inspect. Fork. Improve.
          </h1>
          <p
            className="reveal muted"
            style={{
              marginTop: "clamp(12px,2vh,20px)",
              fontSize: "var(--body-size)",
              maxWidth: 600,
            }}
          >
            Cyber Snake is open source and deployed — try it now.
          </p>
          <div style={{ height: "clamp(24px,4vh,40px)" }} />
          <div
            className="reveal"
            style={{
              display: "flex",
              gap: "clamp(12px,2vw,24px)",
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            <Link
              href="/play"
              className="card glow-pulse"
              style={{
                textDecoration: "none",
                color: "var(--bg)",
                background: "var(--green)",
                border: "none",
                fontWeight: 700,
                fontSize: "var(--body-size)",
                padding: "clamp(12px,2vw,18px) clamp(20px,3vw,32px)",
                borderRadius: 6,
                display: "inline-block",
              }}
            >
              ▶ Play Now
            </Link>
            <a
              href="https://github.com/Caesar2333/Cyber-Snake"
              target="_blank"
              rel="noopener noreferrer"
              className="card"
              style={{
                textDecoration: "none",
                color: "var(--green)",
                borderColor: "var(--green)",
                fontWeight: 500,
                fontSize: "var(--body-size)",
                padding: "clamp(12px,2vw,18px) clamp(20px,3vw,32px)",
                borderRadius: 6,
                display: "inline-block",
              }}
            >
              ⌘ github.com/Caesar2333/Cyber-Snake
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
