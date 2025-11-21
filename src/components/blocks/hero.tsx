"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { handleExternalRedirect } from "@/lib/utils";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const setSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    setSize();

    type Particle = {
      x: number;
      y: number;
      speed: number;
      opacity: number;
      fadeDelay: number;
      fadeStart: number;
      fadingOut: boolean;
    };

    let particles: Particle[] = [];
    let raf = 0;

    const count = () => Math.floor((canvas.width * canvas.height) / 7000);

    const make = (): Particle => {
      const fadeDelay = Math.random() * 600 + 100;
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        speed: Math.random() / 5 + 0.1,
        opacity: 0.7,
        fadeDelay,
        fadeStart: Date.now() + fadeDelay,
        fadingOut: false,
      };
    };

    const reset = (p: Particle) => {
      p.x = Math.random() * canvas.width;
      p.y = Math.random() * canvas.height;
      p.speed = Math.random() / 5 + 0.1;
      p.opacity = 0.7;
      p.fadeDelay = Math.random() * 600 + 100;
      p.fadeStart = Date.now() + p.fadeDelay;
      p.fadingOut = false;
    };

    const init = () => {
      particles = [];
      for (let i = 0; i < count(); i++) particles.push(make());
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.y -= p.speed;
        if (p.y < 0) reset(p);

        if (!p.fadingOut && Date.now() > p.fadeStart) p.fadingOut = true;

        if (p.fadingOut) {
          p.opacity -= 0.008;
          if (p.opacity <= 0) reset(p);
        }

        ctx.fillStyle = `rgba(10, 10, 10, ${p.opacity})`;
        ctx.fillRect(p.x, p.y, 0.6, Math.random() * 2 + 1);
      });

      raf = requestAnimationFrame(draw);
    };

    const onResize = () => {
      setSize();
      init();
    };

    window.addEventListener("resize", onResize);
    init();
    raf = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="minimal-root">
      <style>{`
@import url('https://fonts.cdnfonts.com/css/hubot-sans');

.minimal-root, .minimal-root * {
  box-sizing: border-box;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

.minimal-root {
  position: relative;
  width: 100%;
  min-height: 100vh;
  overflow: hidden;
  --bg: #fafafa;
  --fg: #0a0a0a;
  --muted: #6b7280;
  --border: #e5e7eb;
  --accent: #f3f4f6;
  background: var(--bg);
  color: var(--fg);
  font-family: 'Hubot Sans', ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Inter, Helvetica, Arial, "Apple Color Emoji","Segoe UI Emoji";
}

/* header */
.header {
  position: absolute;
  top: 0; left: 0; right: 0;
  padding: 20px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid var(--border);
  z-index: 10;
  gap: 32px;
}

.brand {
  font-size: 14px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--fg);
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}

.brand img {
  height: 24px;
  width: auto;
}

.nav {
  display: flex;
  align-items: center;
  gap: 24px;
  flex: 1;
  justify-content: center;
}

.nav-link {
  font-size: 14px;
  color: var(--muted);
  text-decoration: none;
  transition: color 0.2s;
  cursor: pointer;
  white-space: nowrap;
}

.nav-link:hover {
  color: var(--fg);
}

.nav-cta {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.cta {
  height: 36px;
  padding: 0 14px;
  border-radius: 10px;
  background: white;
  color: var(--fg);
  border: 1px solid var(--border);
  font-size: 13px;
  line-height: 36px;
  cursor: pointer;
  transition: background 0.2s;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  white-space: nowrap;
}

.cta:hover { 
  background: #f9fafb; 
}

@media (max-width: 1024px) {
  .nav {
    display: none;
  }
  
  .header {
    justify-content: space-between;
  }
}

/* hero center */
.hero {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  text-align: center;
  pointer-events: none;
  z-index: 5;
}

.yc-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #fff;
  background: linear-gradient(135deg, #FF6A00 0%, #F26522 100%);
  border: none;
  padding: 6px 12px;
  border-radius: 8px;
  margin-bottom: 16px;
  box-shadow: 0 2px 8px rgba(255, 106, 0, 0.25);
  font-weight: 600;
}

.kicker {
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);
  margin-bottom: 14px;
}

.title {
  font-weight: 600;
  font-size: clamp(32px, 8vw, 88px);
  line-height: 0.95;
  margin: 0;
  color: var(--fg);
  text-shadow: none;
}

.subtitle {
  margin-top: 18px;
  font-size: clamp(14px, 2.2vw, 18px);
  color: var(--muted);
}

/* accent lines container */
.accent-lines {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1;
}

/* base line visuals */
.hline, .vline {
  position: absolute;
  background: var(--border);
  opacity: .75;
  will-change: transform, opacity;
}

/* horizontal lines */
.hline {
  height: 1px; left: 0; right: 0;
  transform: scaleX(0);
  transform-origin: 50% 50%;
  animation: drawX 800ms cubic-bezier(.22,.61,.36,1) forwards;
}

.hline:nth-child(1){ top: 20%; animation-delay: 150ms; }
.hline:nth-child(2){ top: 50%; animation-delay: 280ms; }
.hline:nth-child(3){ top: 80%; animation-delay: 410ms; }

/* vertical lines */
.vline {
  width: 1px; top: 0; bottom: 0;
  transform: scaleY(0);
  transform-origin: 50% 0%;
  animation: drawY 900ms cubic-bezier(.22,.61,.36,1) forwards;
}

.vline:nth-child(4){ left: 20%; animation-delay: 520ms; }
.vline:nth-child(5){ left: 50%; animation-delay: 640ms; }
.vline:nth-child(6){ left: 80%; animation-delay: 760ms; }

/* subtle gradient shimmer while drawing */
.hline::after, .vline::after{
  content:"";
  position:absolute;
  inset:0;
  background: linear-gradient(90deg, transparent, rgba(10,10,10,.15), transparent);
  opacity:0;
  animation: shimmer 900ms ease-out forwards;
}

.hline:nth-child(1)::after{ animation-delay: 150ms; }
.hline:nth-child(2)::after{ animation-delay: 280ms; }
.hline:nth-child(3)::after{ animation-delay: 410ms; }
.vline:nth-child(4)::after{ animation-delay: 520ms; }
.vline:nth-child(5)::after{ animation-delay: 640ms; }
.vline:nth-child(6)::after{ animation-delay: 760ms; }

/* keyframes */
@keyframes drawX {
  0% { transform: scaleX(0); opacity: 0; }
  60% { opacity: .9; }
  100% { transform: scaleX(1); opacity: .75; }
}

@keyframes drawY {
  0% { transform: scaleY(0); opacity: 0; }
  60% { opacity: .9; }
  100% { transform: scaleY(1); opacity: .75; }
}

@keyframes shimmer {
  0% { opacity: .0; }
  30% { opacity: .25; }
  100% { opacity: 0; }
}

/* canvas */
.particleCanvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  mix-blend-mode: multiply;
  opacity: .4;
  z-index: 2;
}

/* watermark pattern */
.watermark-pattern {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 1;
  overflow: hidden;
  mask-image: 
    linear-gradient(to bottom, transparent 0%, transparent 15%, black 20%),
    radial-gradient(ellipse 600px 400px at center, transparent 42%, black 50%);
  -webkit-mask-image: 
    linear-gradient(to bottom, transparent 0%, transparent 15%, black 20%),
    radial-gradient(ellipse 600px 400px at center, transparent 42%, black 50%);
  mask-composite: intersect;
  -webkit-mask-composite: source-in;
}

.watermark-item {
  position: absolute;
  font-size: 24px;
  font-weight: 900;
  color: transparent;
  -webkit-text-stroke: 1.5px rgba(156, 163, 175, 0.5);
  text-stroke: 1.5px rgba(156, 163, 175, 0.5);
  letter-spacing: 0.1em;
  white-space: nowrap;
  opacity: 0.6;
  animation: watermarkFloat 8s ease-in-out infinite;
  transform-origin: center;
}

@keyframes watermarkFloat {
  0%, 100% {
    transform: translateY(0) scale(1);
    opacity: 0.3;
  }
  50% {
    transform: translateY(-10px) scale(1.05);
    opacity: 0.5;
  }
}

/* footer section (copy) */
.content {
  position: absolute;
  left: 0; right: 0; bottom: 0;
  padding: 32px 24px;
  border-top: 1px solid var(--border);
  display: grid;
  place-items: center;
  text-align: center;
  gap: 6px;
  z-index: 5;
}

.content .tag {
  font-size: 12px;
  color: var(--muted);
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.content .heading {
  font-size: 22px;
  font-weight: 600;
  color: var(--fg);
}

.content .desc {
  font-size: 14px;
  color: var(--muted);
  max-width: 680px;
}
      `}</style>

      {/* Header */}
      <header className="header">
        <a className="brand" href="#" onClick={handleExternalRedirect}>
          <Image
            src="/logo-dark.png"
            alt="xPay"
            width={100}
            height={24}
            className="h-6 w-auto"
          />
        </a>
        <nav className="nav">
          <a 
            className="nav-link" 
            href="#products"
            onClick={(e) => {
              e.preventDefault();
              const section = document.querySelector('[data-products]');
              section?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Products
          </a>
          <a 
            className="nav-link" 
            href="#pricing"
            onClick={(e) => {
              e.preventDefault();
              const section = document.querySelector('[data-pricing]');
              section?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Pricing
          </a>
          <a 
            className="nav-link" 
            href="#blogs"
            onClick={(e) => {
              e.preventDefault();
              window.open('https://blog.xpaycheckout.com', '_blank');
            }}
          >
            Blogs
          </a>
          <a 
            className="nav-link" 
            href="#faqs"
            onClick={(e) => {
              e.preventDefault();
              const section = document.querySelector('[data-faqs]');
              section?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            FAQs
          </a>
          <a 
            className="nav-link" 
            href="#careers"
            onClick={(e) => {
              e.preventDefault();
              window.open('mailto:careers@xpaycheckout.com', '_blank');
            }}
          >
            Careers
          </a>
        </nav>
        <div className="nav-cta">
          <button 
            className="cta" 
            type="button" 
            onClick={() => {
              const contactSection = document.querySelector('[data-contact]');
              if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
              } else {
                window.open('mailto:hello@xpaycheckout.com', '_blank');
              }
            }}
          >
            Talk to Founder
          </button>
        </div>
      </header>

      {/* Particles */}
      <canvas ref={canvasRef} className="particleCanvas" />

      {/* Accent Lines (now animated on mount) */}
      <div className="accent-lines">
        <div className="hline" />
        <div className="hline" />
        <div className="hline" />
        <div className="vline" />
        <div className="vline" />
        <div className="vline" />
      </div>

      {/* Watermark Pattern Background */}
      <div className="watermark-pattern">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="watermark-item"
            style={{
              left: `${(i % 10) * 10}%`,
              top: `${Math.floor(i / 10) * 12}%`,
              animationDelay: `${i * 0.1}s`,
            }}
          >
            XPAY
          </div>
        ))}
      </div>

      {/* Hero */}
      <main className="hero">
        <div>
          <div className="yc-badge">
            <span>Y Combinator</span>
            <span style={{ opacity: 0.9 }}>W24</span>
          </div>
          <div className="kicker">Go Global, Effortlessly</div>
          <h1 className="title">
            Experience the Future<br/>of Selling Globally
          </h1>
          <p className="subtitle">
            Accept payments from 110+ currencies and 150+ countries. Billing, tax, and payments—all in one platform.
          </p>
        </div>
      </main>

      {/* Bottom content */}
      <section className="content">
        <div className="tag">Built for Global Scale</div>
        <div className="heading">Billing. Tax. Payments. All in One.</div>
        <p className="desc">
          Expand internationally with ease. We handle billing operations, sales tax compliance, and global payments—so you can focus on building.
        </p>
      </section>
    </section>
  );
}

