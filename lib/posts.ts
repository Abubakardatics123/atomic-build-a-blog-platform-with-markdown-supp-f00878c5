import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { Post, PostMeta } from "@/types/post";

const postsDirectory = path.join(process.cwd(), "content/posts");

function ensurePostsDir() {
  if (!fs.existsSync(postsDirectory)) {
    fs.mkdirSync(postsDirectory, { recursive: true });
  }
}

export function getAllPostSlugs(): string[] {
  ensurePostsDir();
  const fileNames = fs.readdirSync(postsDirectory);
  return fileNames
    .filter(function(f) { return f.endsWith(".md"); })
    .map(function(f) { return f.replace(/\.md$/, ""); });
}

export function getPostBySlug(slug: string): Post | null {
  ensurePostsDir();
  const fullPath = path.join(postsDirectory, slug + ".md");
  if (!fs.existsSync(fullPath)) return null;

  const fileContents = fs.readFileSync(fullPath, "utf8");
  const matterResult = matter(fileContents);
  const data = matterResult.data;
  const content = matterResult.content;
  const stats = readingTime(content);

  const post: Post = {
    slug: slug,
    title: data.title || "Untitled",
    excerpt: data.excerpt || "",
    content: content,
    date: data.date ? new Date(data.date).toISOString() : new Date().toISOString(),
    author: data.author || "Alex Morgan",
    authorAvatar: data.authorAvatar || "/images/author-alex-morgan.jpg",
    tags: data.tags || [],
    readingTime: Math.ceil(stats.minutes),
    coverImage: data.coverImage,
    featured: data.featured || false,
  };
  return post;
}

export function getAllPosts(): Post[] {
  const slugs = getAllPostSlugs();
  const posts = slugs
    .map(function(slug) { return getPostBySlug(slug); })
    .filter(function(post): post is Post { return post !== null; })
    .sort(function(a, b) { return new Date(b.date).getTime() - new Date(a.date).getTime(); });
  return posts;
}

export function getAllPostsMeta(): PostMeta[] {
  return getAllPosts().map(function(post) {
    const meta: PostMeta = {
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      date: post.date,
      author: post.author,
      authorAvatar: post.authorAvatar,
      tags: post.tags,
      readingTime: post.readingTime,
      coverImage: post.coverImage,
      featured: post.featured,
    };
    return meta;
  });
}

export function getFeaturedPost(): Post | null {
  const posts = getAllPosts();
  const featured = posts.find(function(p) { return p.featured; });
  return featured || posts[0] || null;
}

export function getPostsByTag(tag: string): Post[] {
  return getAllPosts().filter(function(post) {
    return post.tags.map(function(t) { return t.toLowerCase(); }).includes(tag.toLowerCase());
  });
}

export function getAllTags(): Array<{ tag: string; count: number }> {
  const posts = getAllPosts();
  const tagMap: Record<string, number> = {};
  posts.forEach(function(post) {
    post.tags.forEach(function(tag) {
      tagMap[tag] = (tagMap[tag] || 0) + 1;
    });
  });
  return Object.entries(tagMap)
    .map(function(entry) { return { tag: entry[0], count: entry[1] }; })
    .sort(function(a, b) { return b.count - a.count; });
}

export function getAdjacentPosts(slug: string): { prev: PostMeta | null; next: PostMeta | null } {
  const posts = getAllPostsMeta();
  const index = posts.findIndex(function(p) { return p.slug === slug; });
  return {
    prev: index < posts.length - 1 ? posts[index + 1] : null,
    next: index > 0 ? posts[index - 1] : null,
  };
}
