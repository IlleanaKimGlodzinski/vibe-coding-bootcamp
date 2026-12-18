"use client";

import { useState } from "react";

const COLORS = ["#FFFFFF", "#E0F7F3", "#FFF4D6", "#F3E8FF", "#FFE4E8"];

export default function ColorButton() {
  const [index, setIndex] = useState(0);

  function nextColor() {
    const next = (index + 1) % COLORS.length;
    setIndex(next);
    document.body.style.backgroundColor = COLORS[next];
  }

  return (
    <button
      type="button"
      onClick={nextColor}
      className="mt-10 rounded-full bg-[#1A1A2E] px-6 py-3 text-white font-semibold shadow transition hover:scale-105"
    >
      Hintergrundfarbe wechseln
    </button>
  );
}
