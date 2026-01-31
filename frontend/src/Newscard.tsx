import React from "react";
import "./Newscard.css";
import { Article } from "./SampleData";

const NewsCard: React.FC<{ article: Article }> = ({ article }) => {
  
  // Logic to format the source and time
  const formatMeta = () => {
    // 1. Format Domain (CNN -> cnn.com)
    const domain = `${article.source.toLowerCase().replace(/\s+/g, '')}.com`;

    // 2. Calculate Relative Time
    const now = new Date();
    const published = new Date(article.publishedAt);
    
    // Calculate difference in milliseconds and convert to hours
    const diffInMs = now.getTime() - published.getTime();
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));

    let timeDisplay;
    if (diffInHours < 1) {
      timeDisplay = "Just now";
    } else if (diffInHours < 24) {
      // Show hours if less than 24 (e.g., 8h)
      timeDisplay = `${diffInHours}h`;
    } else {
      // Show days if 24 or more (e.g., 1d)
      const diffInDays = Math.floor(diffInHours / 24);
      timeDisplay = `${diffInDays}d`;
    }

    return `${domain} • ${timeDisplay}`;
  };

  return (
    <div className="news-card">
      <img className="news-img" src={article.imageUrl} alt={article.title} />
      <div className="news-text">
        <h3 className="headline">{article.title}</h3>
        <p className="desc">{article.description}</p>
        
        {/* Updated Meta Section */}
        <p className="meta">
          {formatMeta()}
        </p>

        <a href="#" className="read-btn">
          Read full story →
        </a>
      </div>
    </div>
  );
};

export default NewsCard;