export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  authorAvatar?: string;
  tags: string[];
  readingTime: number;
  coverImage?: string;
  featured?: boolean;
}

export interface PostMeta {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  authorAvatar?: string;
  tags: string[];
  readingTime: number;
  coverImage?: string;
  featured?: boolean;
}

export interface TocItem {
  id: string;
  text: string;
  level: number;
}

export interface Author {
  name: string;
  bio: string;
  avatar: string;
  role: string;
  social: {
    twitter?: string;
    github?: string;
    linkedin?: string;
    email?: string;
  };
}
