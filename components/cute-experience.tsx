"use client";

import { useEffect } from "react";
import type { Screen } from "@/lib/content";
import { HandbookScreen } from "./cute/handbook-screen";
import { HelpFriendScreen } from "./cute/help-friend-screen";
import { HomeScreen } from "./cute/home-screen";
import { BottomNav, Footer, Header } from "./cute/layout-chrome";
import { PracticeScreen } from "./cute/practice-screen";
import { RecognizeScreen } from "./cute/recognize-screen";
import { SafetyScreen } from "./cute/safety-screen";

export function CuteExperience({ screen }: { screen: Screen }) {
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
      { threshold: 0.12 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [screen]);

  return (
    <div className="cw-root">
      <a className="cw-skip" href="#cute-main">
        Đi tới nội dung chính
      </a>
      <Header screen={screen} />
      <main id="cute-main">
        {screen === "home" && <HomeScreen />}
        {screen === "recognize" && <RecognizeScreen />}
        {screen === "challenge" && <HelpFriendScreen />}
        {screen === "voice" && <PracticeScreen />}
        {screen === "handbook" && <HandbookScreen />}
        {screen === "safety" && <SafetyScreen />}
      </main>
      <Footer />
      <BottomNav screen={screen} />
    </div>
  );
}
