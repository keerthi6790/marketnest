'use client';

import Link from 'next/link';
import SafeImage from '@/components/ui/SafeImage';
import type { ThemeConfig, BlogPost } from '@/lib/api/types';
import { ArrowLeft, Calendar, User, Clock } from 'lucide-react';

interface Props {
  theme: ThemeConfig;
  post: BlogPost;
}

export default function BlogPostView({ post }: Props) {
  const publishedDate = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : null;

  const wordCount = (post.content || '').trim().split(/\s+/).length;
  const readMinutes = Math.max(1, Math.ceil(wordCount / 220));

  let tagList: string[] = [];
  if (Array.isArray(post.tags)) {
    tagList = post.tags;
  } else if (typeof post.tags === 'string') {
    try {
      const parsed = JSON.parse(post.tags);
      tagList = Array.isArray(parsed) ? parsed : post.tags.split(',').map((t) => t.trim());
    } catch {
      tagList = post.tags.split(',').map((t) => t.trim()).filter(Boolean);
    }
  }

  const imageUrl = post.featuredImage || post.coverImage;

  const parseInline = (text: string) =>
    text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code class="mn-code px-1.5 py-0.5 rounded bg-[#FAF3E8]">$1</code>');

  const renderFormattedContent = (content: string) => {
    const lines = content.split('\n');
    const elements: React.ReactNode[] = [];
    let listBuffer: string[] = [];

    const flushList = (keyPrefix: number) => {
      if (listBuffer.length > 0) {
        elements.push(
          <ul key={`ul-${keyPrefix}`} className="my-4 space-y-2 list-disc list-inside mn-body" style={{ color: 'var(--mn-ink-secondary)' }}>
            {listBuffer.map((item, idx) => (
              <li key={`li-${idx}`} dangerouslySetInnerHTML={{ __html: parseInline(item) }} />
            ))}
          </ul>
        );
        listBuffer = [];
      }
    };

    lines.forEach((line, index) => {
      const trimmed = line.trim();
      if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
        listBuffer.push(trimmed.slice(2));
        return;
      }
      flushList(index);
      if (!trimmed) return;

      if (trimmed.startsWith('### ')) {
        elements.push(
          <h3 key={`h3-${index}`} className="mn-subhead text-xl mt-8 mb-3" dangerouslySetInnerHTML={{ __html: parseInline(trimmed.slice(4)) }} />
        );
      } else if (trimmed.startsWith('## ')) {
        elements.push(
          <h2
            key={`h2-${index}`}
            className="mn-headline text-2xl sm:text-3xl mt-10 mb-4 pb-2 border-b"
            style={{ borderColor: 'var(--mn-border)' }}
            dangerouslySetInnerHTML={{ __html: parseInline(trimmed.slice(3)) }}
          />
        );
      } else if (trimmed.startsWith('# ')) {
        elements.push(
          <h1 key={`h1-${index}`} className="mn-display mt-8 mb-4" dangerouslySetInnerHTML={{ __html: parseInline(trimmed.slice(2)) }} />
        );
      } else {
        elements.push(
          <p
            key={`p-${index}`}
            className="my-4 mn-body-lg"
            style={{ color: 'var(--mn-ink-secondary)' }}
            dangerouslySetInnerHTML={{ __html: parseInline(trimmed) }}
          />
        );
      }
    });

    flushList(lines.length);
    return elements;
  };

  return (
    <article className="max-w-3xl mx-auto py-12 px-4 space-y-8">
      <div>
        <Link href="/blog" className="mn-btn-ghost mn-btn-sm -ml-3">
          <ArrowLeft size={16} /> Back to Studio Journal
        </Link>
      </div>

      <header className="space-y-4">
        {post.category && <span className="mn-tag-forest">{post.category}</span>}
        <h1 className="mn-display">{post.title}</h1>
        <div className="flex flex-wrap items-center gap-4 mn-caption" style={{ color: 'var(--mn-ink-muted)' }}>
          <span className="inline-flex items-center gap-1.5">
            <User size={14} /> {post.author || 'MarketNest Editorial'}
          </span>
          {publishedDate && (
            <span className="inline-flex items-center gap-1.5">
              <Calendar size={14} /> {publishedDate}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5">
            <Clock size={14} /> {readMinutes} min read
          </span>
        </div>
        {post.excerpt && (
          <p className="mn-body-lg pt-3 border-t" style={{ color: 'var(--mn-ink-secondary)', borderColor: 'var(--mn-border)' }}>
            {post.excerpt}
          </p>
        )}
      </header>

      {imageUrl && (
        <div className="rounded-[12px] overflow-hidden border" style={{ borderColor: 'var(--mn-border)' }}>
          <SafeImage src={imageUrl} alt={post.title} width={1200} height={750} className="w-full h-auto block" />
        </div>
      )}

      <div>{post.content ? renderFormattedContent(post.content) : null}</div>

      {tagList.length > 0 && (
        <div className="pt-6 border-t flex flex-wrap gap-2" style={{ borderColor: 'var(--mn-border)' }}>
          {tagList.map((tag, idx) => (
            <span key={idx} className="mn-tag-forest">
              #{tag.replace(/^#/, '')}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}
