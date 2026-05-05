---
title: "Getting Started with Next.js 14 App Router"
excerpt: "A comprehensive guide to building modern web applications with Next.js 14's App Router, server components, and the new data fetching patterns."
date: "2024-07-15"
author: "Alex Morgan"
authorAvatar: "/images/author-alex-morgan.jpg"
tags: ["Next.js", "React", "Web Development"]
coverImage: "/images/nextjs-app-router-guide.jpg"
featured: true
---

# Getting Started with Next.js 14 App Router

Next.js 14 introduces a powerful new paradigm for building React applications. The App Router, built on React Server Components, fundamentally changes how we think about data fetching, rendering, and routing.

## What is the App Router?

The App Router is Next.js's new routing system that lives in the `app/` directory. Unlike the Pages Router, it uses React Server Components by default, which means your components run on the server and send only the necessary HTML to the client.

```typescript
// app/page.tsx - This is a Server Component by default
export default async function HomePage() {
  const data = await fetch('https://api.example.com/posts');
  const posts = await data.json();

  return (
    <main>
      {posts.map((post: Post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </main>
  );
}
```

## Key Concepts

### Server Components vs Client Components

By default, all components in the `app/` directory are **Server Components**. They can:

- Fetch data directly without useEffect
- Access backend resources securely
- Reduce the JavaScript bundle sent to the client

To opt into client-side rendering, add the `"use client"` directive:

```typescript
"use client";

import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}
```

### File-based Routing

The App Router uses a file-system based routing approach:

| File | Route |
|------|-------|
| `app/page.tsx` | `/` |
| `app/blog/page.tsx` | `/blog` |
| `app/blog/[slug]/page.tsx` | `/blog/:slug` |
| `app/blog/[...slug]/page.tsx` | `/blog/*` |

### Layouts

Layouts are shared UI that wraps multiple pages. They persist across navigations and don't re-render:

```typescript
// app/layout.tsx
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav>Navigation</nav>
        {children}
        <footer>Footer</footer>
      </body>
    </html>
  );
}
```

## Data Fetching

### Server-side Data Fetching

```typescript
async function getPost(slug: string) {
  const res = await fetch(`https://api.example.com/posts/${slug}`, {
    next: { revalidate: 3600 }, // Revalidate every hour
  });

  if (!res.ok) throw new Error('Failed to fetch post');
  return res.json();
}
```

### Static Generation with generateStaticParams

```typescript
export async function generateStaticParams() {
  const posts = await getAllPosts();

  return posts.map((post) => ({
    slug: post.slug,
  }));
}
```

## Conclusion

The Next.js 14 App Router represents a significant leap forward in React application development. By embracing Server Components and the new data fetching patterns, you can build faster, more scalable applications with less client-side JavaScript.

Start experimenting with the App Router today — the performance improvements and developer experience enhancements are well worth the learning curve.
