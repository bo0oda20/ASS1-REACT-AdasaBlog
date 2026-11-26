import { Link } from "react-router-dom";
import { ArrowLeft, Clock, Star } from "lucide-react";
import { formatDate } from "../lib/data";

export default function FeaturedCard({ post }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group grid overflow-hidden rounded-3xl border border-line bg-surface transition hover:border-brand/40 md:grid-cols-2"
    >
      <div className="flex flex-col p-6 sm:p-9">
        <div className="flex items-center gap-3 text-xs text-muted">
          <span className="rounded-full border border-brand/30 bg-brand/10 px-3 py-1 font-bold text-brand">{post.category}</span>
          <span className="flex items-center gap-1.5"><Clock size={13} />{post.readTime}</span>
        </div>
        <h3 className="mt-6 text-2xl font-extrabold leading-snug transition group-hover:text-brand sm:text-3xl">{post.title}</h3>
        <p className="mt-4 text-sm leading-7 text-muted">{post.excerpt}</p>

        <div className="mt-auto flex items-center justify-between pt-10">
          <div className="flex items-center gap-3">
            <span className="relative">
              <img src={post.author.avatar} alt={post.author.name} className="size-11 rounded-full object-cover" />
              <i className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-surface bg-brand" />
            </span>
            <span className="leading-tight">
              <b className="block text-sm">{post.author.name}</b>
              <span className="text-[11px] text-muted">{formatDate(post.date)}</span>
            </span>
          </div>
          <span className="flex items-center gap-2 text-sm font-bold text-brand">
            اقرأ المقال <ArrowLeft size={16} className="transition group-hover:-translate-x-1" />
          </span>
        </div>
      </div>

      <div className="relative min-h-64 overflow-hidden">
        <img src={post.image} alt={post.title} className="absolute inset-0 size-full object-cover transition duration-500 group-hover:scale-105" />
        <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-gradient-to-l from-gold to-orange-500 px-3 py-1 text-xs font-bold text-white">
          مميز <Star size={12} className="fill-white" />
        </span>
      </div>
    </Link>
  );
}
