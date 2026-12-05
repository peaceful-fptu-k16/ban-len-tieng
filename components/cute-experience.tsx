"use client";

import { useEffect, type ReactNode } from "react";
import type { Screen } from "@/lib/content";
import { BottomNav, Footer, Header } from "./cute/layout-chrome";

export function CuteShell({ screen, children }: { screen: Screen; children: ReactNode }) {
  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>(".cw-reveal");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: "0px 0px 90px 0px" },
    );

    const viewHeight = window.innerHeight || 800;
    nodes.forEach((node) => {
      const rect = node.getBoundingClientRect();
      if (rect.top < viewHeight + 90) {
        node.classList.add("is-visible");
      } else {
        observer.observe(node);
      }
    });

    return () => observer.disconnect();
  }, [screen]);

  return (
    <div className="cw-root">
      <a className="cw-skip" href="#cute-main">
        Đi tới nội dung chính
      </a>
      <Header screen={screen} />
      <main id="cute-main">{children}</main>
      <Footer />
      <BottomNav screen={screen} />
    </div>
  );
}
