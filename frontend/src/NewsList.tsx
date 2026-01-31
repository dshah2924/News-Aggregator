import React from "react";

interface Article {
  id: string;
  title: string;
  description: string;
  source: string;
  publishedAt: string;
  imageUrl: string;
  url: string;
}

interface Props {
  articles: Article[];
}

const NewsList: React.FC<Props> = ({ articles }) => {
  if (!articles.length) return null;

  // First article = hero
  const [hero, ...rest] = articles;

  return (
    <div className="news-wrapper">
      {/* HERO STORY */}
      <div className="hero-card">
        <img src={hero.imageUrl} alt={hero.title} />
        <div className="hero-content">
          <h1>{hero.title}</h1>
          <p>{hero.description}</p>
          <span className="meta">
            {hero.source} •{" "}
            {new Date(hero.publishedAt).toLocaleTimeString()}
          </span>
          <a href={hero.url} target="_blank" rel="noreferrer">
            Read full story →
          </a>
        </div>
      </div>

      {/* OPTIONAL: Smaller stories */}
      <div className="story-list">
        {rest.slice(0, 4).map((a) => (
          <div key={a.id} className="story-item">
            <h4>{a.title}</h4>
            <span>{a.source}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsList;