import raw from "../data/posts.json";
import { Sun, User, Mountain, SlidersHorizontal, Settings } from "lucide-react";

// الأحدث أولاً
export const posts = [...raw.posts].sort((a, b) => new Date(b.date) - new Date(a.date));
export const featuredPosts = posts.filter((p) => p.featured);
export const latestPosts = posts.filter((p) => !p.featured).slice(0, 3);
export const siteInfo = raw.siteInfo;

// العدد محسوب من المقالات نفسها (قيم count في الملف غير دقيقة)
export const categories = raw.categories.map((c) => ({
  ...c,
  count: raw.posts.filter((p) => p.category === c.name).length,
}));

export const categoryIcons = {
  إضاءة: Sun,
  بورتريه: User,
  "مناظر طبيعية": Mountain,
  تقنيات: SlidersHorizontal,
  معدات: Settings,
};

// الكُتّاب بترتيب ظهورهم في البيانات
export const authors = (() => {
  const seen = new Map();
  raw.posts.forEach((p) => { if (!seen.has(p.author.name)) seen.set(p.author.name, p.author); });
  return [...seen.values()];
})();

export const formatDate = (d) =>
  new Date(d).toLocaleDateString("ar-EG", { day: "numeric", month: "long", year: "numeric" });

export const categoryLink = (name) => `/blog?category=${encodeURIComponent(name)}`;
