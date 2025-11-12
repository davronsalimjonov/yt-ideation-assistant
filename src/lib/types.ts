export type Video = {
  id: string;
  title: string;
  publishedAt: string;
  tags?: string[];
  url: string;
};

export type Topic = {
  topic: string;
  confidence: number;
  evidence: string[];
};

export type NewsItem = {
  title: string;
  url: string;
  publishedAt: string;
  source: string;
};

export type RedditItem = {
  title: string;
  url: string;
  createdUtc: number;
  subreddit: string;
  score: number;
};

export type Idea = {
  title: string;
  thumbDesign: string;
  videoIdea: string;
};

export type AnalysisResult = {
  channelId: string;
  channelTitle?: string;
  videos: Video[];
  topics: Topic[];
  news: NewsItem[];
  reddit: RedditItem[];
  ideas: Idea[];
  warnings?: string[];
};
