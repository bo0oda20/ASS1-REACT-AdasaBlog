import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, FolderOpen, Info, Newspaper, PenTool, Users } from "lucide-react";
import Badge from "../components/Badge";
import FeaturedCard from "../components/FeaturedCard";
import PostCard from "../components/PostCard";
import Newsletter from "../components/Newsletter";
import { categories, categoryIcons, categoryLink, featuredPosts, latestPosts } from "../lib/data";

const stats = [
  { icon: Newspaper, value: "+50", label: "مقالة" },
  { icon: Users, value: "+10 ألف", label: "قارئ" },
  { icon: FolderOpen, value: "4", label: "تصنيفات" },
  { icon: PenTool, value: "6", label: "كاتب" },
];

export default function Home() {
  useEffect(() => { document.title = "عدسة | عالم التصوير الفوتوغرافي"; }, []);

  return (
    <>
      {/* Hero */}
      <section className="bg-grid relative overflow-hidden">
        <div className="pointer-events-none absolute -left-40 top-10 size-[500px] rounded-full bg-orange-600/10 blur-[120px]" />
        <div className="pointer-events-none absolute -right-40 bottom-0 size-[500px] rounded-full bg-amber-500/10 blur-[120px]" />
        <div className="relative mx-auto flex min-h-[640px] max-w-4xl flex-col items-center justify-center px-4 py-20 text-center">
          <Badge>مرحباً بك في عدسة</Badge>
          <h1 className="mt-8 text-5xl font-black leading-[1.4] sm:text-6xl md:text-7xl">
            اكتشف <span className="text-gradient">فن</span>
            <br />
            التصوير الفوتوغرافي
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-muted">انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في التصوير.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link to="/blog" className="btn-primary">استكشف المقالات <ArrowLeft size={16} /></Link>
            <Link to="/about" className="btn-outline"><Info size={16} />اعرف المزيد</Link>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex w-36 flex-col items-center rounded-2xl border border-line bg-white/[0.03] px-4 py-5">
                <Icon size={18} className="text-brand" />
                <b className="mt-2 text-xl text-brand">{value}</b>
                <span className="text-xs text-muted">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="bg-gradient-to-b from-orange-950/20 to-transparent py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <Badge>مميز</Badge>
              <h2 className="mt-5 text-4xl font-black sm:text-5xl">مقالات مختارة</h2>
              <p className="mt-3 text-sm text-muted">محتوى منتقى ليبدأ رحلة تعلمك</p>
            </div>
            <Link to="/blog" className="btn-primary !rounded-lg !py-2">عرض الكل</Link>
          </div>
          <div className="space-y-8">
            {featuredPosts.map((p) => <FeaturedCard key={p.id} post={p} />)}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="border-t border-line bg-[#0f0f0f] py-20">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6">
          <Badge>التصنيفات</Badge>
          <h2 className="mt-5 text-4xl font-black sm:text-5xl">استكشف حسب الموضوع</h2>
          <p className="mt-3 text-sm text-muted">اعثر على محتوى مصمم حسب اهتماماتك</p>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c) => {
              const Icon = categoryIcons[c.name];
              return (
                <Link key={c.name} to={categoryLink(c.name)} className="group rounded-2xl border border-line bg-surface p-6 text-start transition hover:-translate-y-1 hover:border-brand/50">
                  <span className="grid size-11 place-items-center rounded-xl border border-brand/30 bg-brand/10 text-brand transition group-hover:bg-brand group-hover:text-white">
                    {Icon && <Icon size={20} />}
                  </span>
                  <h3 className="mt-5 text-sm font-bold">{c.name}</h3>
                  <p className="mt-1 text-xs text-muted">{c.count} مقالة</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Latest */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <Badge>الأحدث</Badge>
              <h2 className="mt-5 text-4xl font-black sm:text-5xl">أحدث المقالات</h2>
              <p className="mt-3 text-sm text-muted">محتوى طازج من المطبعة</p>
            </div>
            <Link to="/blog" className="flex items-center gap-2 text-sm font-bold text-brand">
              عرض جميع المقالات <ArrowLeft size={16} />
            </Link>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {latestPosts.map((p) => <PostCard key={p.id} post={p} />)}
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
