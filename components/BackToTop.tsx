
"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 450);

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      title="Back to top"
      className="fixed bottom-6 right-5 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-violet-300/30 bg-[#171923]/90 text-violet-200 shadow-lg shadow-black/30 backdrop-blur-xl transition hover:-translate-y-1 hover:border-violet-300/60 hover:bg-violet-400 hover:text-[#111018] sm:bottom-8 sm:right-8"
    >
      <ArrowUp size={19} />
    </button>
  );
}
