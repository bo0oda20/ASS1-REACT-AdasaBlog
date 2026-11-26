import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ChevronLeft, ChevronRight, LayoutGrid, List, Search, SearchX } from "lucide-react";
import Badge from "../components/Badge";
import PostCard from "../components/PostCard";
import { categories, posts } from "../lib/data";

const PAGE_SIZE = 6;

export default function Blog() {
  const [params, setParams] = useSearchParams();
  const [view, setView] = useState("grid");

  const category = params.get("category") || "all";
  const q = params.get("q") || "";
  const rawPage = Number(params.get("page")) || 1;

  useEffect(() => { document.title = "المدونة | عدسة"; }, []);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return posts.filter((p) => {
      const inCategory = category === "all" || p.category === category;
      const inSearch =
        !term ||
        [p.title, p.excerpt, ...p.tags].some((t) => t.toLowerCase().includes(term));
      return inCategory && inSearch;
    });
  }, [category, q]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = Math.min(Math.max(rawPage, 1), totalPages);
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const update = (next) => {
    const p = new URLSearchParams(params);
    Object.entries(next).forEach(([k, v]) => (v && v !== "all" && v !== 1 ? p.set(k, v) : p.delete(k)));
    setParams(p, { replace: true });
  };
  const goTo = (n) => { update({ page: n }); window.scrollTo({ top: 0, behavior: "smooth" }); };

  const arrowBtn = "grid size-10 place-items-center rounded-lg border border-line transition disabled:opacity-40";

  return (
    <>
      <section className="bg-grid relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute left-1/2 top-0 h-60 w-[600px] -translate-x-1/2 bg-orange-600/15 blur-[100px]" />
        <div className="relative mx-auto max-w-3xl px-4 py-16 text-center sm:py-20">
          <Badge>مدونتنا</Badge>
          <h1 className="mt-6 text-5xl font-black sm:text-6xl">
            استكشف <span className="text-gradient">مقالاتنا</span>
          </h1>
          <p className="mt-5 text-muted">اكتشف الدروس والرؤى وأفضل الممارسات للتصوير الحديث</p>
        </div>
      </section>

      {/* Toolbar */}
      <section className="border-b border-line bg-[#0c0c0c]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
          <label className="relative block w-full lg:w-72">
            <Search size={16} className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={q}
              onChange={(e) => update({ q: e.target.value, page: 1 })}
              placeholder="ابحث في المقالات..."
              className="h-11 w-full rounded-xl border border-line bg-surface ps-11 pe-4 text-sm outline-none transition placeholder:text-muted focus:border-brand"
            />
          </label>
          <div className="flex flex-wrap gap-2">
            {[{ name: "all", label: "جميع المقالات" }, ...categories.map((c) => ({ name: c.name, label: c.name }))].map((c) => (
              <button
                key={c.name}
                onClick={() => update({ category: c.name, page: 1 })}
                className={`rounded-lg border px-4 py-2 text-xs font-bold transition ${
                  category === c.name ? "border-brand bg-brand text-white" : "border-line text-muted hover:border-brand/50 hover:text-white"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="mb-8 flex items-center justify-between">
          <p className="text-sm text-muted">عرض <b className="text-white">{filtered.length}</b> مقالات</p>
          <div className="flex gap-1 rounded-lg border border-line bg-surface p-1">
            {[{ id: "list", icon: List, label: "عرض قائمة" }, { id: "grid", icon: LayoutGrid, label: "عرض شبكي" }].map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                onClick={() => setView(id)}
                aria-label={label}
                aria-pressed={view === id}
                className={`grid size-8 place-items-center rounded-md transition ${view === id ? "bg-brand text-white" : "text-muted hover:text-white"}`}
              >
                <Icon size={16} />
              </button>
            ))}
          </div>
        </div>

        {visible.length === 0 ? (
          <div className="flex flex-col items-center rounded-2xl border border-dashed border-line py-20 text-center">
            <SearchX size={40} className="text-brand" />
            <h3 className="mt-4 text-xl font-bold">لا توجد نتائج مطابقة</h3>
            <p className="mt-2 text-sm text-muted">جرّب كلمات بحث أخرى أو اختر تصنيفاً مختلفاً.</p>
            <button onClick={() => setParams({}, { replace: true })} className="btn-primary mt-6">عرض جميع المقالات</button>
          </div>
        ) : (
          <div className={view === "grid" ? "grid gap-8 md:grid-cols-2 lg:grid-cols-3" : "flex flex-col gap-6"}>
            {visible.map((p) => <PostCard key={p.id} post={p} view={view} />)}
          </div>
        )}

        {totalPages > 1 && (
          <nav className="mt-14 flex flex-col items-center gap-3" aria-label="ترقيم الصفحات">
            <div className="flex items-center gap-2">
              <button onClick={() => goTo(page - 1)} disabled={page === 1} aria-label="الصفحة السابقة" className={`${arrowBtn} enabled:hover:border-brand`}>
                <ChevronRight size={16} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  onClick={() => goTo(n)}
                  aria-current={n === page ? "page" : undefined}
                  className={`grid size-10 place-items-center rounded-lg border text-xs font-bold transition ${
                    n === page ? "border-brand bg-brand text-white" : "border-line text-muted hover:border-brand/50 hover:text-white"
                  }`}
                >
                  {n}
                </button>
              ))}
              <button onClick={() => goTo(page + 1)} disabled={page === totalPages} aria-label="الصفحة التالية" className={`${arrowBtn} enabled:hover:border-brand`}>
                <ChevronLeft size={16} />
              </button>
            </div>
            <p className="text-xs text-muted">صفحة {page} من {totalPages}</p>
          </nav>
        )}
      </section>
    </>
  );
}
