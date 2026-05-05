---
title: "React Performance Optimization: A Practical Guide"
excerpt: "Learn proven techniques to optimize React application performance including memoization, code splitting, virtualization, and profiling strategies."
date: "2024-06-01"
author: "Alex Morgan"
authorAvatar: "/images/author-alex-morgan.jpg"
tags: ["React", "Performance", "JavaScript", "Frontend"]
coverImage: "/images/react-performance-optimization.jpg"
featured: false
---

# React Performance Optimization: A Practical Guide

Performance optimization in React is both an art and a science. Before optimizing, always measure — premature optimization is the root of all evil.

## Measuring Performance First

Use React DevTools Profiler to identify bottlenecks:

```typescript
import { Profiler } from 'react';

function onRenderCallback(
  id: string,
  phase: 'mount' | 'update',
  actualDuration: number,
) {
  console.log(`${id} took ${actualDuration}ms to ${phase}`);
}

<Profiler id="PostList" onRender={onRenderCallback}>
  <PostList posts={posts} />
</Profiler>
```

## Memoization Strategies

### React.memo for Component Memoization

```typescript
const PostCard = React.memo(function PostCard({ post }: { post: Post }) {
  return (
    <article>
      <h2>{post.title}</h2>
      <p>{post.excerpt}</p>
    </article>
  );
});
```

### useMemo for Expensive Computations

```typescript
function PostList({ posts, searchQuery }: Props) {
  const filteredPosts = useMemo(() => {
    return posts.filter(post =>
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [posts, searchQuery]);

  return <div>{filteredPosts.map(post => <PostCard key={post.id} post={post} />)}</div>;
}
```

### useCallback for Stable Function References

```typescript
function SearchPage() {
  const [query, setQuery] = useState('');

  const handleSearch = useCallback((value: string) => {
    setQuery(value);
    trackSearchEvent(value); // Stable reference prevents re-renders
  }, []);

  return <SearchInput onSearch={handleSearch} />;
}
```

## Code Splitting

### Dynamic Imports with next/dynamic

```typescript
import dynamic from 'next/dynamic';

const HeavyChart = dynamic(() => import('./HeavyChart'), {
  loading: () => <ChartSkeleton />,
  ssr: false, // Disable SSR for client-only components
});
```

### Route-based Code Splitting

Next.js App Router automatically code-splits by route. Each `page.tsx` is a separate chunk.

## List Virtualization

For long lists, only render visible items:

```typescript
import { useVirtualizer } from '@tanstack/react-virtual';

function VirtualPostList({ posts }: { posts: Post[] }) {
  const parentRef = useRef<HTMLDivElement>(null);

  const virtualizer = useVirtualizer({
    count: posts.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 200,
  });

  return (
    <div ref={parentRef} style={{ height: '600px', overflow: 'auto' }}>
      <div style={{ height: virtualizer.getTotalSize() }}>
        {virtualizer.getVirtualItems().map(virtualItem => (
          <div
            key={virtualItem.key}
            style={{
              position: 'absolute',
              top: virtualItem.start,
              height: virtualItem.size,
            }}
          >
            <PostCard post={posts[virtualItem.index]} />
          </div>
        ))}
      </div>
    </div>
  );
}
```

## Image Optimization

Always use Next.js Image component:

```typescript
import Image from 'next/image';

<Image
  src="/images/post-cover.jpg"
  alt="Post cover"
  width={800}
  height={400}
  priority={isAboveFold}
  placeholder="blur"
  blurDataURL={blurDataUrl}
/>
```

## Conclusion

React performance optimization is about making smart trade-offs. Start by measuring, identify the real bottlenecks, and apply targeted optimizations. The techniques covered here — memoization, code splitting, and virtualization — cover the vast majority of real-world performance issues.

Remember: a fast app that ships is better than a perfectly optimized app that never does.
