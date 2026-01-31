import React, { useRef, useEffect } from "react";
import "./SourceSlider.css";

const defaultSources = [
  "MS",
  "NYTIMES",
  "FOXNEWS",
  "PJMEDIA",
  "USATODAY",
  "NPR",
  "BBC",
  "NEWSMAX",
  "CBSNEWS",
  "TECHCRUNCH",
  "APNEWS",
  "VOX",
  "CNN",
];

interface Props {
  sources?: string[];
  activeSource: string;
  setSource: (src: string) => void;
}

const SourceSlider: React.FC<Props> = ({
  sources = defaultSources,
  activeSource,
  setSource,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  // explicitly tell TypeScript this is a mutable ref that stores an array of buttons
  const buttonsRef = useRef<(HTMLButtonElement | null)[]>([]);

  const scrollLeft = () => {
    const currentIndex = sources.findIndex((src) => src === activeSource);
    const prevIndex = (currentIndex - 1 + sources.length) % sources.length;
    setSource(sources[prevIndex]);
    scrollRef.current?.scrollBy({ left: -200, behavior: "smooth" });
  };

  const scrollRight = () => {
    const currentIndex = sources.findIndex((src) => src === activeSource);
    const nextIndex = (currentIndex + 1) % sources.length;
    setSource(sources[nextIndex]);
    scrollRef.current?.scrollBy({ left: 200, behavior: "smooth" });
  };

  // ✅ Auto-scroll the active button into view when it changes
  useEffect(() => {
    const idx = sources.findIndex((src) => src === activeSource);
    const currentBtn = buttonsRef.current[idx];
    if (currentBtn) {
      currentBtn.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [activeSource, sources]);

  return (
    <div className="source-filter-container">
      {/* ◀ Left Arrow */}
      <button className="arrow-btn left" onClick={scrollLeft}>
        <span className="arrow-symbol">‹</span>
      </button>

      {/* 📰 Scrollable category buttons */}
      <div className="source-scroll" ref={scrollRef}>
        {sources.map((src, idx) => (
          <button
            key={src}
            ref={(el: HTMLButtonElement | null) => {
              buttonsRef.current[idx] = el;
            }}
            className={`source-btn ${activeSource === src ? "active" : ""}`}
            onClick={() => setSource(src)}
          >
            {src}
          </button>
        ))}
      </div>

      {/* ▶ Right Arrow */}
      <button className="arrow-btn right" onClick={scrollRight}>
        <span className="arrow-symbol">›</span>
      </button>
    </div>
  );
};

export default SourceSlider;