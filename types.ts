
export interface Article {
  id: string;
  title: string;
  category: string;
  timestamp: string;
  summary?: string;
  content?: string[];
  imageUrl: string;
  author?: {
    name: string;
    avatar: string;
    publishedDate: string;
  };
  tags?: string[];
  stats?: {
    likes: string;
    comments: string;
  };
}

export type ViewType = 'home' | 'detail';
