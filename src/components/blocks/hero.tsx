"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { handleExternalRedirect } from "@/lib/utils";
import "./hero-animations.css";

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
    <section className="relative w-full min-h-screen overflow-hidden bg-[#fafafa] text-[#0a0a0a] antialiased" style={{ fontFamily: "'Hubot Sans', ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Inter, Helvetica, Arial, 'Apple Color Emoji', 'Segoe UI Emoji'" }}>

      {/* Header */}
      <header className="absolute top-0 left-0 right-0 px-6 py-5 flex items-center justify-between lg:justify-between border-b border-[#e5e7eb] z-10 gap-8">
        <a 
          className="text-sm tracking-[0.06em] uppercase text-[#0a0a0a] no-underline flex items-center gap-2 flex-shrink-0" 
          href="#" 
          onClick={handleExternalRedirect}
        >
          <Image
            src="/logo-dark.png"
            alt="xPay"
            width={100}
            height={24}
            className="h-6 w-auto"
          />
        </a>
        <nav className="hidden lg:flex items-center gap-6 flex-1 justify-center">
          <a 
            className="text-sm text-[#6b7280] no-underline transition-colors duration-200 cursor-pointer whitespace-nowrap hover:text-[#0a0a0a]" 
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
            className="text-sm text-[#6b7280] no-underline transition-colors duration-200 cursor-pointer whitespace-nowrap hover:text-[#0a0a0a]" 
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
            className="text-sm text-[#6b7280] no-underline transition-colors duration-200 cursor-pointer whitespace-nowrap hover:text-[#0a0a0a]" 
            href="#blogs"
            onClick={(e) => {
              e.preventDefault();
              window.open('https://blog.xpaycheckout.com', '_blank');
            }}
          >
            Blogs
          </a>
          <a 
            className="text-sm text-[#6b7280] no-underline transition-colors duration-200 cursor-pointer whitespace-nowrap hover:text-[#0a0a0a]" 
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
            className="text-sm text-[#6b7280] no-underline transition-colors duration-200 cursor-pointer whitespace-nowrap hover:text-[#0a0a0a]" 
            href="#careers"
            onClick={(e) => {
              e.preventDefault();
              window.open('mailto:careers@xpaycheckout.com', '_blank');
            }}
          >
            Careers
          </a>
        </nav>
        <div className="flex items-center gap-3 flex-shrink-0">
          <button 
            className="h-9 px-3.5 rounded-[10px] bg-white text-[#0a0a0a] border border-[#e5e7eb] text-[13px] leading-9 cursor-pointer transition-colors duration-200 shadow-[0_1px_2px_rgba(0,0,0,0.05)] whitespace-nowrap hover:bg-[#f9fafb]" 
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
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full pointer-events-none mix-blend-multiply opacity-40 z-[2]" 
      />

      {/* Accent Lines (now animated on mount) */}
      <div className="absolute inset-0 pointer-events-none z-[1]">
        <div className="hero-hline absolute h-px left-0 right-0 top-[20%] bg-[#e5e7eb] opacity-75 will-change-transform origin-center scale-x-0" />
        <div className="hero-hline absolute h-px left-0 right-0 top-[50%] bg-[#e5e7eb] opacity-75 will-change-transform origin-center scale-x-0" />
        <div className="hero-hline absolute h-px left-0 right-0 top-[80%] bg-[#e5e7eb] opacity-75 will-change-transform origin-center scale-x-0" />
        <div className="hero-vline absolute w-px top-0 bottom-0 left-[20%] bg-[#e5e7eb] opacity-75 will-change-transform origin-top scale-y-0" />
        <div className="hero-vline absolute w-px top-0 bottom-0 left-[50%] bg-[#e5e7eb] opacity-75 will-change-transform origin-top scale-y-0" />
        <div className="hero-vline absolute w-px top-0 bottom-0 left-[80%] bg-[#e5e7eb] opacity-75 will-change-transform origin-top scale-y-0" />
      </div>

      {/* Watermark Pattern Background */}
      <div 
        className="absolute inset-0 pointer-events-none z-[1] overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent 0%, transparent 15%, black 20%), radial-gradient(ellipse 600px 400px at center, transparent 42%, black 50%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, transparent 15%, black 20%), radial-gradient(ellipse 600px 400px at center, transparent 42%, black 50%)',
          maskComposite: 'intersect',
          WebkitMaskComposite: 'source-in',
        }}
      >
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="hero-watermark-item absolute text-2xl font-black text-transparent whitespace-nowrap opacity-60 origin-center"
            style={{
              left: `${(i % 10) * 10}%`,
              top: `${Math.floor(i / 10) * 12}%`,
              animationDelay: `${i * 0.1}s`,
              WebkitTextStroke: '1.5px rgba(156, 163, 175, 0.5)',
              letterSpacing: '0.1em',
            } as React.CSSProperties}
          >
            XPAY
          </div>
        ))}
      </div>

      {/* Hero */}
      <main className="absolute inset-0 grid place-items-center text-center pointer-events-none z-[5]">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.1em] uppercase text-white bg-gradient-to-br from-[#FF6A00] to-[#F26522] border-0 py-1.5 px-3 rounded-lg mb-4 shadow-[0_2px_8px_rgba(255,106,0,0.25)] font-semibold">
            <span>Y Combinator</span>
            <span className="opacity-90">W24</span>
          </div>
          <div className="text-xs tracking-[0.14em] uppercase text-[#6b7280] mb-3.5">
            Go Global, Effortlessly
          </div>
          <h1 className="font-semibold text-[clamp(32px,8vw,88px)] leading-[0.95] m-0 text-[#0a0a0a]">
            Experience the Future<br/>of Selling Globally
          </h1>
          <p className="mt-4.5 text-[clamp(14px,2.2vw,18px)] text-[#6b7280]">
            Accept payments from 110+ currencies and 150+ countries. Billing, tax, and payments—all in one platform.
          </p>
        </div>
      </main>

      {/* Bottom content */}
      <section className="absolute left-0 right-0 bottom-0 py-8 px-6 border-t border-[#e5e7eb] grid place-items-center text-center gap-1.5 z-[5]">
        <div className="text-xs text-[#6b7280] tracking-[0.08em] uppercase">
          Built for Global Scale
        </div>
        <div className="text-[22px] font-semibold text-[#0a0a0a]">
          Billing. Tax. Payments. All in One.
        </div>
        <p className="text-sm text-[#6b7280] max-w-[680px]">
          Expand internationally with ease. We handle billing operations, sales tax compliance, and global payments—so you can focus on building.
        </p>
      </section>
    </section>
  );
}

