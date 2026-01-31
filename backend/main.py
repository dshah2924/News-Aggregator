from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import feedparser
from datetime import datetime, timedelta
from bs4 import BeautifulSoup

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

RSS_SOURCES = {
    "MS": "https://rss.app/feeds/teDdmsrQMQa3WL5P.xml",
    "NYTIMES": "https://rss.app/feeds/oaIgVxiNANoTNrJo.xml",
    "FOXNEWS": "https://rss.app/feeds/FN1wSL9uOye1w8SZ.xml",
    "PJMEDIA": "https://rss.app/feeds/NqNqG0vL6EpyGww2.xml",
    "USATODAY": "https://rss.app/feeds/HlSf7bj6YPDLbWB0.xml",
    "NPR": "https://rss.app/feeds/SAB9HU43xXLzllYH.xml",
    "BBC": "https://rss.app/feeds/2e19g1rjZ66O416n.xml",
    "NEWSMAX": "https://rss.app/feeds/dGKpii6aUM9WP0mf.xml",
    "CBSNEWS": "https://rss.app/feeds/txhuP4i3pWXKi417.xml",
    "TECHCRUNCH": "https://rss.app/feeds/tGwtNtrpxcD6sqO9.xml",
    "APNEWS": "https://rss.app/feeds/ysgSK5bJkw8dZDkn.xml",
    "VOX": "https://rss.app/feeds/t7Hrsm574v9A44Aq.xml",
    "CNN": "https://rss.app/feeds/tTWnpqRL1kY8uxZD.xml",
}


def clean_html(text: str) -> str:
    soup = BeautifulSoup(text or "", "html.parser")
    return soup.get_text(" ", strip=True)


def get_image(entry):
    if "media_content" in entry and entry.media_content:
        return entry.media_content[0].get("url")
    return "https://source.unsplash.com/600x400/?news"


@app.get("/api/news")
def get_news():
    articles = []
    now = datetime.utcnow()
    cutoff = now - timedelta(hours=24)

    for source, url in RSS_SOURCES.items():
        feed = feedparser.parse(url)

        for entry in feed.entries[:10]:
            published = entry.get("published_parsed") or entry.get("updated_parsed")
            pub_time = datetime(*published[:6]) if published else now

            if pub_time < cutoff:
                continue

            articles.append({
                "id": f"{source}-{entry.get('link','')}",
                "title": entry.get("title", ""),
                "description": clean_html(entry.get("summary", "")),
                "source": source,
                "publishedAt": pub_time.isoformat(),
                "imageUrl": get_image(entry),
                "url": entry.get("link", ""),
            })

    articles.sort(key=lambda x: x["publishedAt"], reverse=True)
    return {"articles": articles}