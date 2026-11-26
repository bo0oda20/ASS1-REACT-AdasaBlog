import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, Clock, Tag } from "lucide-react";
import PostCard from "../components/PostCard";
import NotFound from "./NotFound";
import { categoryLink, formatDate, posts } from "../lib/data";

export default function BlogDetails() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);

  useEffect(() => { if (post) document.title = `${post.title} | عدسة`; }, [post]);

  if (!post) return <NotFound />;

  const related = posts.filter((p) => p.category === post.category && p.id !== post.id).slice(0, 3);
  const blocks = post.content.split("\n\n").filter(Boolean);

  return (
    <article>
      <header className="bg-grid relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute left-1/2 top-0 h-60 w-[600px] -translate-x-1/2 bg-orange-600/15 blur-[100px]" />
        <div className="relative mx-auto max-w-4xl px-4 pb-12 pt-10 sm:px-6">
          <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted transition hover:text-brand">
            <ArrowRight size={16} /> العودة إلى المدونة
          </Link>
          <div className="mt-8 flex items-center gap-3 text-xs text-muted">
            <Link to={categoryLink(post.category)} className="rounded-full border border-brand/30 bg-brand/10 px-3 py-1 font-bold text-brand">{post.category}</Link>
            <span className="flex items-center gap-1.5"><Clock size={13} />{post.readTime}</span>
          </div>
          <h1 className="mt-5 text-3xl font-black leading-[1.5] sm:text-5xl">{post.title}</h1>
          <p className="mt-4 text-lg leading-8 text-muted">{post.excerpt}</p>
          <div className="mt-8 flex items-center gap-3">
            <span className="relative">
              <img src={post.author.avatar} alt={post.author.name} className="size-12 rounded-full object-cover" />
              <i className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-ink bg-brand" />
            </span>
            <span className="leading-tight">
              <b className="block">{post.author.name}</b>
              <span className="text-xs text-muted">{post.author.role} • {formatDate(post.date)}</span>
            </span>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <img src={post.image} alt={post.title} className="-mt-px h-64 w-full rounded-b-3xl object-cover sm:h-[420px]" />

        <div className="mx-auto mt-12 max-w-2xl">
          {blocks.map((b, i) =>
            b.startsWith("## ") ? (
              <h2 key={i} className="mb-4 mt-10 flex items-center gap-3 text-2xl font-extrabold before:h-7 before:w-1 before:rounded-full before:bg-brand">
                {b.replace("## ", "")}
              </h2>
            ) : (
              <p key={i} className="mb-5 text-base leading-9 text-white/80">{b}</p>
            )
          )}

          <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-line pt-6">
            <Tag size={16} className="text-brand" />
            {post.tags.map((t) => (
              <Link key={t} to={`/blog?q=${encodeURIComponent(t)}`} className="rounded-lg border border-line px-3 py-1 text-xs text-muted transition hover:border-brand hover:text-brand">
                {t}
              </Link>
            ))}
          </div>

          <div className="mt-8 flex items-center gap-4 rounded-2xl border border-line bg-surface p-5">
            <img src={post.author.avatar} alt="" className="size-16 rounded-full object-cover" />
            <div>
              <p className="text-xs text-muted">كُتب بواسطة</p>
              <b className="text-lg">{post.author.name}</b>
              <p className="text-sm text-brand">{post.author.role}</p>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mx-auto mt-20 max-w-7xl px-4 pb-24 sm:px-6">
          <h2 className="mb-8 text-3xl font-black">مقالات ذات صلة</h2>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => <PostCard key={p.id} post={p} />)}
          </div>
        </section>
      )}
    </article>
  );
}
