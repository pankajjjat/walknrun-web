import postsJson from "@/content/blog.json";

export type Post = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  paragraphs: string[];
};

export const posts = postsJson.posts as Post[];
