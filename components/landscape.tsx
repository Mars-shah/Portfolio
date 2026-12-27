"use client";
import { pineAndPostUrl } from "./projects";
import { useEffect, useRef } from "react";

// Sky, horizon, distant rock, lit rock, forest, shore, water, moonlight
const colors: Record<string, string[]> = {
  Winter: [
    "#091526",
    "#172f58",
    "#759ada",
    "#364f81",
    "#a6cffb",
    "#203d68",
    "#091b34",
    "#396496",
    "#ffefd0",
  ],
  Spring: [
    "#1d1632",
    "#714d89",
    "#ffb9b1",
    "#805d92",
    "#ffd5d6",
    "#4b426b",
    "#211f40",
    "#9f698a",
    "#fff0ca",
  ],
  Summer: [
    "#062532",
    "#126480",
    "#ffbd71",
    "#566685",
    "#ffc687",
    "#154d58",
    "#082633",
    "#217076",
    "#ffed96",
  ],
  Autumn: [
    "#261525",
    "#883e42",
    "#ffac53",
    "#9e5041",
    "#ffb65e",
    "#602d32",
    "#301b26",
    "#ae5340",
    "#ffde91",
  ],
};
function paint(c: CanvasRenderingContext2D) {
  const season = document.documentElement.dataset.season || "Winter";
  const [night, sky, horizon, rock, light, trees, shore, lake, moon] =
    colors[season] || colors.Winter;
  const winter = season === "Winter";
  let seed = 503;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  function box(x: number, y: number, w: number, h: number, color: string) {
    c.fillStyle = color;
    c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
  }
  function gradient(y: number, end: number, ...stops: string[]) {
    const g = c.createLinearGradient(0, y, 0, end);
    stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s));
    c.fillStyle = g;
    c.fillRect(0, y, 480, end - y);
  }
  function glow(x: number, y: number, r: number, color: string) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, color.slice(0, 7) + "00");
    c.fillStyle = g;
    c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  gradient(0, 200, night, sky, horizon);
  for (let i = 0; i < 155; i++) {
    const x = rand() * 480,
      y = rand() * 135;
    box(x, y, 1, 1, i % 3 ? light + "88" : "#fff");
    if (i % 20 === 0) {
      box(x - 1, y, 3, 1, light);
      box(x, y - 2, 1, 5, light);
    }
  }
  glow(273, 68, 80, moon + "48");
  for (let i = -17; i <= 17; i++) {
    const w = Math.sqrt(304 - i * i);
    box(273 - w, 68 + i, 2 * w, 1, moon);
  }
  for (let i = 0; i < 54; i++)
    box(
      rand() * 480,
      87 + rand() * 64,
      rand() * 54,
      1 + rand() * 2,
      horizon + "38",
    );
  // Broken ridgelines with facets on the moon-facing slopes.
  function ridge(points: number[][], base: string, lit: string) {
    for (let n = 1; n < points.length; n++) {
      const [x, y] = points[n - 1],
        [end, b] = points[n];
      let jitter = 0;
      for (let i = x; i < end; i++) {
        jitter = jitter * 0.84 + (rand() - 0.5) * 3;
        const top = y + ((b - y) * (i - x)) / (end - x) + jitter;
        box(i, top, 1, 203 - top, base);
        if (y > b === i > 273) {
          const depth =
            (1 + Math.sin(i * 0.32) * 0.45 + Math.sin(i * 0.09) * 0.5) *
            Math.max(0, (163 - top) * 0.35);
          box(i, top, 1, depth + rand() * 3, lit);
          box(i, top + depth + rand() * 5, 1, rand() * 4, lit);
        }
      }
    }
  }
  ridge(
    [
      [0, 142],
      [135, 132],
      [175, 103],
      [193, 120],
      [222, 89],
      [261, 139],
      [284, 121],
      [306, 134],
      [365, 76],
      [389, 103],
      [402, 95],
      [480, 152],
    ],
    rock,
    light,
  );
  ridge(
    [
      [0, 176],
      [190, 132],
      [216, 150],
      [244, 138],
      [290, 173],
      [379, 121],
      [400, 135],
      [480, 101],
    ],
    trees,
    rock,
  );
  function pine(x: number, y: number, h: number, shade: string, snow = false) {
    box(x - h * 0.014, y - h, h * 0.03 + 1, h, shade);
    for (let i = 1; i <= h * 0.9; i++) {
      const w =
        (i * 0.21 + 1) *
        (0.63 + 0.37 * (((i * 7) / h) % 1)) *
        (0.78 + rand() * 0.4);
      box(x - w, y - h + i, 2 * w + 1, 1, shade);
      if (snow && ((i * 7) / h) % 1 < 0.32)
        box(x - w, y - h + i, w * 1.15, 1, winter ? light + "aa" : rock);
    }
  }
  for (let i = 0; i < 480; i += 2)
    pine(i, 204, 9 + rand() * 16 + Math.abs(i - 260) * 0.16, shore);
  gradient(200, 300, lake, sky, night);
  for (let y = 200; y < 300; y++) {
    for (let n = 0; n < 7; n++)
      box(rand() * 480, y, rand() * 31, 1, n % 2 ? light + "44" : night + "55");
    box(
      273 + (rand() - 0.5) * (y - 183) * 0.57 - 9,
      y,
      rand() * 18,
      1,
      moon + (y % 3 ? "75" : "cc"),
    );
  }
  for (let i = 0; i < 47; i++)
    pine(345 + rand() * 145, 213, 40 + rand() * 52, shore, true);
  // Snow bank, timber lodge, roof and divided windows
  for (let y = 204; y < 225; y++) {
    const x = 302 + Math.abs(y - 215) * 5 + rand() * 9;
    box(x, y, 480 - x, 1, y < 215 && winter ? light : shore);
  }
  box(347, 179, 63, 28, shore);
  box(375, 181, 34, 26, "#663b37");
  for (let j = 0; j < 24; j++) box(346 + j * 0.72, 183 - j, 32, 1, shore);
  box(388, 151, 7, 20, shore);
  box(387, 150, 9, 3, light);
  for (let j = 0; j < 28; j++) {
    box(339 + j * 0.82, 183 - j, 6, 1, light);
    box(383 - j * 0.82, 183 - j, 36, 1, j < 4 ? night : winter ? light : rock);
  }
  for (const x of [353, 367, 387, 401]) {
    glow(x, 194, 18, "#ff912e88");
    box(x - 4, 188, 8, 11, "#ffad47");
    box(x - 3, 189, 6, 8, "#ffed95");
    box(x - 1, 188, 1, 11, "#884027");
    box(x - 4, 193, 8, 1, "#884027");
    for (let i = 0; i < 18; i++)
      box(x + rand() * 14 - 9, 225 + rand() * 42, rand() * 8, 1, "#ffb75999");
  }
  box(359, 171, 6, 7, "#ffce68");
  for (const x of [322, 339, 420, 454, 472])
    pine(x, 213, 45 + rand() * 70, night, true);
  for (let x = 0; x < 200; x += 7) pine(x, 235, 30 + rand() * 70, night);
  for (let x = 0; x < 480; x++) {
    const y =
      305 - 86 * Math.pow(Math.abs(x - 280) / 280, 2) + 3 * Math.sin(x * 0.09);
    box(x, y, 1, 310 - y, night);
  }
  for (let x = 396; x < 490; x += 9)
    pine(x, 306, 20 + (x - 396) * rand() * 1.65, night);
  for (let x = 0; x < 216; x += 7) pine(x, 304, 25 + (216 - x) * rand(), night);
}
export default function Landscape() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const ctx = canvas.current?.getContext("2d");
    if (!ctx) return;
    paint(ctx);
    const observer = new MutationObserver(() => paint(ctx));
    observer.observe(document.documentElement, {
      attributeFilter: ["data-season"],
    });
    return () => observer.disconnect();
  }, []);
  return (
    <div className="scene">
      <div className="landscape">
        <canvas width="480" height="300" ref={canvas} aria-hidden />
        <a
          className="cabin"
          href={pineAndPostUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Play Pine & Post in a new tab"
        >
          <span>Play Pine &amp; Post ↗</span>
        </a>
      </div>
      <div className="snow" aria-hidden>
        {Array.from({ length: 44 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 37) % 100) + "%",
              animationDuration: 8 + (i % 7) + "s",
              animationDelay: -(i * 2.31) + "s",
            }}
          />
        ))}
      </div>
    </div>
  );
}
