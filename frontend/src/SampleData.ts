export interface Article {
  id: number;
  title: string;
  description: string;
  source: string;
  publishedAt: string;
  imageUrl: string;
}

export const dummyNews: Article[] = [
  {
    id: 1,
    source: "MS",
    title: "New climate report warns of record CO₂ levels",
    description: "Scientists say global CO₂ emissions have reached a new high.",
    publishedAt: "2h ago",
    imageUrl: "https://source.unsplash.com/600x400/?climate,earth",
  },
  {
    id: 2,
    source: "NYTIMES",
    title: "Trump’s EPA plans to ignore health effects of air pollution",
    description: "The administration plans to stop valuing human life when analyzing air control benefits.",
    publishedAt: "4h ago",
    imageUrl: "https://source.unsplash.com/600x400/?pollution,industry",
  },
  {
    id: 3,
    source: "FOXNEWS",
    title: "US stock markets close with minor losses",
    description: "A volatile day ends with a mixed outlook for investors.",
    publishedAt: "1h ago",
    imageUrl: "https://source.unsplash.com/600x400/?stock-market,finance",
  },
  {
    id: 4,
    source: "PJMEDIA",
    title: "UK government passes new technology legislation",
    description: "A major law overhaul introduces stricter rules for AI and data usage.",
    publishedAt: "3h ago",
    imageUrl: "https://source.unsplash.com/600x400/?ai,government",
  },
  {
    id: 5,
    source: "USTODAY",
    title: "Senate debates new economic rescue package",
    description: "Lawmakers consider major spending to stabilize the post‑pandemic economy.",
    publishedAt: "5h ago",
    imageUrl: "https://source.unsplash.com/600x400/?politics,economy",
  },
  {
    id: 6,
    source: "NPR",
    title: "Senate debates new economic rescue package",
    description: "Lawmakers consider major spending to stabilize the post‑pandemic economy.",
    publishedAt: "5h ago",
    imageUrl: "https://source.unsplash.com/600x400/?politics,economy",
  },{
    id: 7,
    source: "BBC",
    title: "Senate debates new economic rescue package",
    description: "Lawmakers consider major spending to stabilize the post‑pandemic economy.",
    publishedAt: "5h ago",
    imageUrl: "https://source.unsplash.com/600x400/?politics,economy",
  },{
    id: 8,
    source: "NEWSMAX",
    title: "Senate debates new economic rescue package",
    description: "Lawmakers consider major spending to stabilize the post‑pandemic economy.",
    publishedAt: "5h ago",
    imageUrl: "https://source.unsplash.com/600x400/?politics,economy",
  },
  {
    id: 9,
    source: "CBSNEWS",
    title: "Senate debates new economic rescue package",
    description: "Lawmakers consider major spending to stabilize the post‑pandemic economy.",
    publishedAt: "5h ago",
    imageUrl: "https://source.unsplash.com/600x400/?politics,economy",
  },{
    id: 10,
    source: "TECHCRUNCH",
    title: "Senate debates new economic rescue package",
    description: "Lawmakers consider major spending to stabilize the post‑pandemic economy.",
    publishedAt: "5h ago",
    imageUrl: "https://source.unsplash.com/600x400/?politics,economy",
  },{
    id: 11,
    source: "APNEWS",
    title: "Senate debates new economic rescue package",
    description: "Lawmakers consider major spending to stabilize the post‑pandemic economy.",
    publishedAt: "5h ago",
    imageUrl: "https://source.unsplash.com/600x400/?politics,economy",
  },{
    id: 12,
    source: "VOX",
    title: "Senate debates new economic rescue package",
    description: "Lawmakers consider major spending to stabilize the post‑pandemic economy.",
    publishedAt: "5h ago",
    imageUrl: "https://source.unsplash.com/600x400/?politics,economy",
  },
  {
    id: 12,
    source: "CNN",
    title: "Senate debates new economic rescue package",
    description: "Lawmakers consider major spending to stabilize the post‑pandemic economy.",
    publishedAt: "5h ago",
    imageUrl: "https://source.unsplash.com/600x400/?politics,economy",
  },
];