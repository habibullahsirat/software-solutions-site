"use client";

import { useEffect, useRef, useState } from "react";
import { Eyebrow } from "./shared";

export default function About() {
  const imageFrame = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const [animateChars, setAnimateChars] = useState(false);
  const title = "Engineering Partners for Ambitious Technology Teams";

  useEffect(() => {
    const image = imageFrame.current;
    const titleNode = heading.current;
    if (!image || !titleNode) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      image.classList.add("is-spread");
      setAnimateChars(true);
      return;
    }

    // Match ScrollTrigger's `top 85%` start and
    // `play none none reverse` actions. Checking the trigger line directly
    // handles both crossings, so scrolling down reveals and scrolling back
    // up reverses the wipe every time.
    let frame = 0;
    const syncImageToTrigger = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const pastTrigger = image.getBoundingClientRect().top <= window.innerHeight * 0.85;
        image.classList.toggle("is-spread", pastTrigger);
      });
    };
    syncImageToTrigger();
    window.addEventListener("scroll", syncImageToTrigger, { passive: true });
    window.addEventListener("resize", syncImageToTrigger);

    // Mirror anime-style-3: chars enter from x=50 at 20ms intervals,
    // over one second, with GSAP's Back.easeOut curve.
    const headingObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimateChars(true);
          headingObserver.unobserve(titleNode);
        }
      },
      { threshold: 0, rootMargin: "0px 0px -10% 0px" },
    );
    headingObserver.observe(titleNode);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", syncImageToTrigger);
      window.removeEventListener("resize", syncImageToTrigger);
      headingObserver.disconnect();
    };
  }, []);

  return (
    <section id="about" className="px-5 py-24">
      <div className="mx-auto grid max-w-[1180px] items-center gap-14 lg:grid-cols-2">
        <div className="nx-media-composition nx-reveal">
          <div ref={imageFrame} className="nx-media-frame anim-left">
            <img
              src="/texvian/images/about.jpg"
              alt="Technology team collaborating in a modern office"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -left-4 rounded-xl bg-white p-5 shadow-xl sm:left-[-24px]">
            <b className="block text-3xl text-[#10162a]">99.9%</b>
            <span className="text-xs text-slate-500">Platform Uptime SLA</span>
          </div>
        </div>
        <div className="nx-reveal">
          <Eyebrow>About Texvian</Eyebrow>
          <h2
            ref={heading}
            className="anime-style-3 mt-4 max-w-[20ch] text-3xl font-semibold leading-tight tracking-[-1.3px] text-[#10162a] sm:text-[42px]"
            aria-label={title}
          >
            <span aria-hidden="true">
              {Array.from(title).map((char, index) =>
                char === " " ? (
                  <span key={index}> </span>
                ) : (
                  <span
                    key={index}
                    className="about-char"
                    style={{
                      opacity: animateChars ? 1 : 0,
                      transform: `translateX(${animateChars ? 0 : 50}px)`,
                      transitionDelay: animateChars ? `${index * 20}ms` : "0ms",
                    }}
                  >
                    {char}
                  </span>
                ),
              )}
            </span>
          </h2>
          <p className="mt-5 leading-7 text-slate-500">
            We’re a team of engineers, strategists and problem-solvers who
            believe technology should make business simpler, faster and more
            resilient. From first architecture decisions to long-term platform
            ownership, we work alongside your team at every step.
          </p>
          <div className="mt-7 grid grid-cols-2 gap-4">
            {[
              ["01", "Senior talent"],
              ["02", "Security first"],
              ["03", "Built to scale"],
              ["04", "True partnership"],
            ].map(([number, label]) => (
              <div key={number} className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-blue-50 text-xs font-bold text-blue-600">
                  {number}
                </span>
                <b className="text-sm text-slate-700">{label}</b>
              </div>
            ))}
          </div>
          <a
            href="#contact"
            className="mt-8 inline-flex rounded-md bg-[#2f5dff] px-5 py-3 text-sm font-bold text-white"
          >
            More About Us <i className="bi bi-arrow-right ml-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
