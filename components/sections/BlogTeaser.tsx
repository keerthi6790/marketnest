'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SafeImage from '@/components/ui/SafeImage';
import type { SectionProps } from '@/lib/sections/types';
import type { BlogPost } from '@/lib/api/types';
import { getBlogPosts } from '@/lib/api/blog';

export default function BlogTeaser({ config }: SectionProps) {
  const p = config.props || {};
  const title = (p.title as string) || 'From the Studio Journal';
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getBlogPosts()
      .then((data) => {
        if (active) {
          setPosts(data.slice(0, 3));
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (!loading && posts.length === 0) return null;

  return (
    <section className="sf-container mn-section">
      <div className="flex items-end justify-between mb-8">
        <h2 className="mn-headline">{title}</h2>
        <Link href="/blog" className="mn-btn-ghost mn-btn-sm">
          All Articles <ArrowRight size={14} />
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-[repeat(3,minmax(0,1fr))] gap-6">
        {posts.map((post) => {
          const imageUrl = post.featuredImage || post.coverImage;
          return (
            <Link key={post.id} href={`/blog/${post.slug}`} className="mn-card overflow-hidden group flex flex-col">
              {imageUrl && (
                <SafeImage
                  src={imageUrl}
                  alt={post.title}
                  width={600}
                  height={400}
                  className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.02]"
                />
              )}
              <div className="p-5 space-y-2 flex-1">
                {post.category && <span className="mn-tag-forest">{post.category}</span>}
                <h3 className="text-lg font-semibold group-hover:underline" style={{ fontFamily: 'var(--sf-heading-font)' }}>
                  {post.title}
                </h3>
                {post.excerpt && (
                  <p className="mn-body-sm line-clamp-2" style={{ color: 'var(--mn-ink-secondary)' }}>
                    {post.excerpt}
                  </p>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
