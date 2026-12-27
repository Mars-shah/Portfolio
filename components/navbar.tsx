"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  Snowflake,
  Sun,
  Leaf,
  Flower2,
  ChevronDown,
  Menu,
  X,
  Check,
} from "lucide-react";

const seasons = {
  Winter: Snowflake,
  Spring: Flower2,
  Summer: Sun,
  Autumn: Leaf,
};
type Season = keyof typeof seasons;

export default function Navbar() {
  const [season, setSeason] = useState<Season>("Winter");
  const [panel, open] = useState<"themes" | "links" | null>(null);
  const nav = useRef<HTMLElement>(null);
  const themeButton = useRef<HTMLButtonElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const Icon = seasons[season];
  useEffect(() => {
    const saved = document.documentElement.dataset.season;
    if (saved && Object.hasOwn(seasons, saved))
      queueMicrotask(() => setSeason(saved as Season));
    function outside(e: Event) {
      if (!nav.current?.contains(e.target as Node)) open(null);
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, []);
  function choose(s: Season) {
    document.documentElement.setAttribute("data-season", s);
    setSeason(s);
    try {
      localStorage.setItem("season", s);
    } catch {}
    open(null);
    themeButton.current?.focus();
  }
  return (
    <nav
      ref={nav}
      aria-label="Main"
      onKeyDown={(e) => {
        if (e.key === "Escape" && panel) {
          (panel === "links" ? menuButton : themeButton).current?.focus();
          open(null);
        }
      }}
    >
      <div className="wrap bar">
        <Link className="brand" href="/" aria-label="Marut Shah home">
          <Image src="/icon.svg" width={40} height={40} alt="" unoptimized />
          <span>Marut Shah</span>
        </Link>
        <button
          className="mobile"
          aria-label="Navigation"
          ref={menuButton}
          aria-expanded={panel === "links"}
          onClick={() => open(panel === "links" ? null : "links")}
        >
          {panel === "links" ? <X /> : <Menu />}
        </button>
        <div
          className={"links " + (panel === "links" ? "expanded" : "")}
          onClick={() => open(null)}
        >
          <Link href="/projects">Projects</Link>
          <Link href="/#about">About</Link>
          <Link href="/#experience">Experience</Link>
          <Link href="/#contact">Contact</Link>
        </div>
        <div className="chooser">
          <button
            ref={themeButton}
            className="season"
            aria-label={"Change theme, " + season}
            aria-expanded={panel === "themes"}
            onClick={() => open(panel === "themes" ? null : "themes")}
          >
            <Icon size={17} />
            {season}
            <ChevronDown size={14} />
          </button>
          {panel === "themes" && (
            <div className="options">
              {(Object.keys(seasons) as Season[]).map((s) => {
                const Symbol = seasons[s];
                return (
                  <button
                    key={s}
                    aria-pressed={season === s}
                    onClick={() => choose(s)}
                  >
                    <Symbol size={17} />
                    {s}
                    {s === season && <Check size={15} />}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
