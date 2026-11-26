import { Link } from "react-router-dom";
import { ChevronLeft, Clock } from "lucide-react";
import { formatDate } from "../lib/data";

function Meta({ post }) {
  return (
    <div className="flex items-center gap-2 text-xs text-muted">
      <Clock size={13} />
      <span>{post.readTime}</span>
      <span>•</span>
      <span>{formatDate(post.date)}</span>
    </div>
  );
}

function Author({ post }) {
  return (
    <div className="flex items-center gap-3">
      <img src={post.author.avatar} alt={post.author.name} className="size-10 rounded-full object-cover" />
      <div className="leading-tight">
        <p className="text-sm font-bold">{post.author.name}</p>
        <p className="text-[11px] text-muted">{post.author.role}</p>
      </div>
    </div>
  );
}

export default function PostCard({ post, view = "grid" }) {
  const isList = view === "list";
  return (
    <Link
      to={`/blog/${post.slug}`}
      className={`group flex overflow-hidden rounded-2xl border border-line bg-surface transition duration-300 hover:-translate-y-1 hover:border-brand/40 ${
        isList ? "flex-col md:flex-row" : "flex-col"
      }`}
    >
      <div className={`relative shrink-0 overflow-hidden ${isList ? "h-56 md:h-auto md:w-80" : "h-56"}`}>
        <img src={post.image} alt={post.title} loading="lazy" className="size-full object-cover transition duration-500 group-hover:scale-105" />
        <span className="absolute right-4 top-4 rounded-full bg-black/70 px-3 py-1 text-xs font-bold backdrop-blur">{post.category}</span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <Meta post={post} />
        <h3 className="mt-3 line-clamp-2 text-lg font-bold leading-snug transition group-hover:text-brand">{post.title}</h3>
        <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted">{post.excerpt}</p>
        <div className="mt-auto flex items-center justify-between border-t border-line pt-4">
          <Author post={post} />
          <span className="grid size-8 place-items-center rounded-full border border-brand/40 text-brand transition group-hover:bg-brand group-hover:text-white">
            <ChevronLeft size={16} />
          </span>
        </div>
      </div>
    </Link>
  );
}
