"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Site-wide motion. Everything is progressive enhancement:
 * content is fully visible without JS, and prefers-reduced-motion
 * disables all of it.
 */
export default function Motion() {
  const ran = useRef(false);

  useEffect(() => {
    if (ran.current) return;
    ran.current = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      // Hero: slow scale settle + parallax drift on scroll
      gsap.fromTo(
        "[data-hero-img]",
        { scale: 1.03 },
        { scale: 1.0, duration: 1.1, ease: "power2.out" }
      );
      gsap.to("[data-hero-img]", {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-hero]",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Hero headline lines rise out of their masks
      gsap.fromTo(
        "[data-hero-line]",
        { yPercent: 115 },
        {
          yPercent: 0,
          duration: 0.65,
          ease: "power4.out",
          stagger: 0.09,
          delay: 0.15,
        }
      );
      gsap.fromTo(
        "[data-hero-fade]",
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          ease: "power3.out",
          stagger: 0.08,
          delay: 0.45,
        }
      );

      // Generic rise reveals
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          }
        );
      });

      // Clip-path image reveals with inner settle
      gsap.utils.toArray<HTMLElement>("[data-clip]").forEach((el) => {
        const img = el.querySelector("img");
        const tl = gsap.timeline({
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
        tl.fromTo(
          el,
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "power4.inOut" }
        );
        if (img) {
          tl.fromTo(
            img,
            { scale: 1.1 },
            { scale: 1, duration: 0.8, ease: "power3.out" },
            0
          );
        }
      });

      // Oversized footer wordmark drifts up into place
      gsap.fromTo(
        "[data-footer-word]",
        { yPercent: 38, opacity: 0.25 },
        {
          yPercent: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-footer]",
            start: "top bottom",
            end: "bottom bottom",
            scrub: true,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return null;
}
