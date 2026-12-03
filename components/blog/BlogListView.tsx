'use client';

import Link from 'next/link';
import SafeImage from '@/components/ui/SafeImage';
import type { ThemeConfig, BlogPost } from '@/lib/api/types';
import { Calendar, User, ArrowRight, BookOpen } from 'lucide-react';

interface Props {
  theme: ThemeConfig;
  posts: BlogPost[];
}

export default function BlogListView({ posts }: Props) {
  return (
    <div className="sf-container py-12 space-y-12">
      <div className="max-w-2xl space-y-3">
        <span className="mn-tag-forest">Studio Journal</span>
        <h1 className="mn-display">Stories from the Workbench</h1>
        <p className="mn-body-lg" style={{ color: 'var(--mn-ink-secondary)' }}>
          Studio visits, material notes, kiln firings, and seasonal care guides written by our makers.
        </p>
      </div>

      {!posts || posts.length === 0 ? (
        <div className="mn-card-elevated p-12 text-center max-w-lg mx-auto space-y-4">
          <BookOpen className="w-10 h-10 mx-auto" style={{ color: 'var(--mn-secondary)' }} />
          <h2 className="mn-subhead">No journal notes published yet</h2>
          <p className="mn-body-sm" style={{ color: 'var(--mn-ink-secondary)' }}>
            Check back soon for fresh studio visits and care guides.
          </p>
          <Link href="/" className="mn-btn-primary mn-btn-sm">
            Return to Marketplace
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 items-start">
          {posts.map((post) => {
            const imageUrl = post.featuredImage || post.coverImage;
            const publishedDate = post.publishedAt
              ? new Date(post.publishedAt).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                })
              : null;

            return (
              <article key={post.id} className="mn-card overflow-hidden group flex flex-col justify-between">
                <div>
                  <Link href={`/blog/${post.slug}`} className="block overflow-hidden" style={{ backgroundColor: 'var(--mn-surface-warm)' }}>
                    {imageUrl ? (
                      <SafeImage
                        src={imageUrl}
                        alt={post.title}
                        width={700}
                        height={460}
                        className="w-full h-auto block transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    ) : (
                      <div className="py-16 flex items-center justify-center">
                        <BookOpen className="w-9 h-9" style={{ color: 'var(--mn-secondary)' }} />
                      </div>
                    )}
                  </Link>

                  <div className="p-5 space-y-3">
                    {post.category && <span className="mn-tag-forest">{post.category}</span>}

                    <div className="flex items-center gap-3 mn-caption" style={{ color: 'var(--mn-ink-muted)' }}>
                      <span className="inline-flex items-center gap-1">
                        <User size={12} /> {post.author || 'MarketNest Editorial'}
                      </span>
                      {publishedDate && (
                        <>
                          <span>·</span>
                          <span className="inline-flex items-center gap-1">
                            <Calendar size={12} /> {publishedDate}
                          </span>
                        </>
                      )}
                    </div>

                    <h2 className="text-xl font-semibold leading-snug group-hover:underline" style={{ fontFamily: 'var(--sf-heading-font)' }}>
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>

                    {post.excerpt && (
                      <p className="mn-body-sm line-clamp-3" style={{ color: 'var(--mn-ink-secondary)' }}>
                        {post.excerpt}
                      </p>
                    )}
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t" style={{ borderColor: 'var(--mn-border)' }}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold"
                    style={{ color: 'var(--mn-primary)' }}
                  >
                    Read Story <ArrowRight size={14} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
