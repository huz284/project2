export interface Author {
  name: string;
  username: string;
}

export interface Post {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featured_image?: string;
  author: Author;
  authorName: string;
  likes: string[];
  comments: string[];
  createdAt: string;
  category?: string;
  status: "draft" | "published";
}

export const samplePosts: Post[] = [];
