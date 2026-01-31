import React, { useEffect, useState, useRef } from "react";
import "./App.css";
import NewsCard from "./Newscard";

const App: React.FC = () => {
  const [articles, setArticles] = useState<any[]>([]);
  const [activeSrc, setActiveSrc] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0); 
  const [searchQuery, setSearchQuery] = useState(""); 
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("http://localhost:8000/api/news")
      .then((res) => res.json())
      .then((data) => setArticles(data.articles))
      .catch((err) => console.error(err));
  }, []);

  const sources = ["ALL", ...Array.from(new Set(articles.map((a) => a.source)))];

  const filtered = articles.filter((a) => {
    // 1. Prepare for searching
    const term = searchQuery.toLowerCase().trim();
    
    // 2. Prepare article content
    const titleLower = (a.title || "").toLowerCase();
    const descLower = (a.description || "").toLowerCase();
    
    // 3. Check if keywords match
    const matchesSearch = titleLower.includes(term) || descLower.includes(term);

    if (term !== "") {
        return matchesSearch;
    }
    const matchesSource = activeSrc === "" || activeSrc === "ALL" || a.source === activeSrc;
    return matchesSource;
  });

  const handleChannelNext = () => {
    const currentIdx = sources.indexOf(activeSrc === "" ? "ALL" : activeSrc);
    const nextIdx = (currentIdx + 1) % sources.length; 
    const nextSource = sources[nextIdx];
    
    setActiveSrc(nextSource === "ALL" ? "" : nextSource);
    setCurrentIndex(0); 
    setSearchQuery(""); 
    scrollToActiveChannel(nextIdx);
  };

  const handleChannelPrev = () => {
    const currentIdx = sources.indexOf(activeSrc === "" ? "ALL" : activeSrc);
    const prevIdx = (currentIdx - 1 + sources.length) % sources.length; 
    const prevSource = sources[prevIdx];
    
    setActiveSrc(prevSource === "ALL" ? "" : prevSource);
    setCurrentIndex(0);
    setSearchQuery(""); // Clear search when switching channels manually
    scrollToActiveChannel(prevIdx);
  };

  const scrollToActiveChannel = (index: number) => {
    if (scrollRef.current) {
      const buttons = scrollRef.current.querySelectorAll('button');
      const targetButton = buttons[index] as HTMLElement;
      if (targetButton) {
        scrollRef.current.scrollTo({
          left: targetButton.offsetLeft - (scrollRef.current.offsetWidth / 2) + (targetButton.offsetWidth / 2),
          behavior: 'smooth'
        });
      }
    }
  };

  const handleNextStory = () => {
    setCurrentIndex((prev) => (prev + 1) % filtered.length);
  };

  const handlePrevStory = () => {
    setCurrentIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
  };

  return (
    <div className="App">
      <div className="section-header">
        <div className="header-content">
          <div className="section-title-tag">Top Stories</div>
          
          <div className="search-wrapper">
            <span className="search-icon">🔍</span>
            <input 
              type="text" 
              placeholder="Search" 
              className="header-search-input"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentIndex(0);    
                setActiveSrc("");      
              }}
            />
          </div>
        </div>
        <div className="section-line"></div>
      </div>

      <div className="filter-wrapper">
        <button className="nav-arrow" onClick={handleChannelPrev}>‹</button>
        <div className="source-bar" ref={scrollRef}>
          {sources.map((s) => (
            <button 
              key={s} 
              className={(activeSrc === s || (activeSrc === "" && s === "ALL")) ? "active" : ""} 
              onClick={() => { 
                setActiveSrc(s === "ALL" ? "" : s); 
                setCurrentIndex(0); 
                setSearchQuery(""); 
              }}
            > {s}
            </button>
          ))}
        </div>
        <button className="nav-arrow" onClick={handleChannelNext}>›</button>
      </div>

      <div className="main-slider-area">
        {filtered.length > 1 && (
            <button className="big-side-arrow left" onClick={handlePrevStory}>‹</button>
        )}
        
        <div className="news-display-area">
          {filtered.length > 0 ? (
            <NewsCard article={filtered[currentIndex]} /> 
          ) : (
            <div className="no-results">
                {searchQuery ? `No news found for "${searchQuery}"` : "Updating feed..."}
            </div>
          )}
        </div>

        {filtered.length > 1 && (
            <button className="big-side-arrow right" onClick={handleNextStory}>›</button>
        )}
      </div>
    </div>
  );
};

export default App;