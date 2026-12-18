"use client";

import SiteLink from "@/components/SiteLink";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  const [currentTime, setCurrentTime] = useState("9:41");
  const pathname = usePathname();
  const main = useRef<HTMLElement>(null);

  function scrollToTop() {
    main.current?.querySelector("[data-scroll-panel]")?.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const hours = now.getHours();
      const minutes = now.getMinutes();
      const formattedTime = `${hours}:${minutes.toString().padStart(2, "0")}`;
      setCurrentTime(formattedTime);
    };

    updateTime();

    const now = new Date();
    const msUntilNextMinute =
      (60 - now.getSeconds()) * 1000 - now.getMilliseconds();

    let interval: NodeJS.Timeout | undefined;
    const initialTimeout = setTimeout(() => {
      updateTime();
      interval = setInterval(updateTime, 60000);
    }, msUntilNextMinute);

    return () => {
      clearTimeout(initialTimeout);
      if (interval) {
        clearInterval(interval);
      }
    };
  }, []);

  return (
    <div className="app-screen h-[100dvh] flex flex-col relative overflow-hidden">
      <header className="relative z-20 grid grid-cols-[1fr_minmax(0,40%)_1fr] items-center px-[min(6vw,1.5rem)] h-11 pt-2 text-black text-sm font-semibold shrink-0">
        <div className="font-bold text-base tracking-tight">{currentTime}</div>
        <button
          type="button"
          aria-label="Scroll to top"
          title="Scroll to top"
          onClick={scrollToTop}
          className="justify-self-center -mt-2 w-full max-w-32 h-11 pt-2 rounded-full cursor-pointer focus-visible:outline-2 focus-visible:outline-blue-600"
        >
          <span className="block h-full bg-black rounded-full" />
        </button>
        <div
          aria-hidden="true"
          className="flex items-center justify-self-end gap-1"
        >
          <div className="flex gap-0.5 items-end">
            <div className="w-1 h-1 bg-black rounded-sm"></div>
            <div className="w-1 h-2 bg-black rounded-sm"></div>
            <div className="w-1 h-3 bg-black rounded-sm"></div>
            <div className="w-1 h-4 bg-black/40 rounded-sm"></div>
          </div>
          <div className="ml-2 flex items-center">
            <div className="w-6 h-3 border border-black rounded-sm relative">
              <div className="absolute inset-0.5 w-3 bg-green-500 rounded-sm"></div>
            </div>
            <div className="w-0.5 h-1.5 bg-black rounded-r-sm ml-0.5"></div>
          </div>
        </div>
      </header>

      {/* Each page scrolls inside its own panel while the status bar stays put. */}
      <main
        ref={main}
        className="max-w-xl mx-auto flex-1 min-h-0 flex flex-col w-full px-[min(7.5vw,1.5rem)] wrap-anywhere"
      >
        {children}
      </main>
      {pathname !== "/" && (
        <footer className="relative z-10 shrink-0">
          <SiteLink
            href="/"
            aria-label="Back to home"
            className="flex justify-center px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-4"
          >
            <span className="w-32 h-1 bg-black/60 rounded-full hover:bg-black/80 transition-colors" />
          </SiteLink>
        </footer>
      )}
    </div>
  );
}
