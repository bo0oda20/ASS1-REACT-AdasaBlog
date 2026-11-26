import { useState } from "react";
import { Link } from "react-router-dom";
import { Github, Heart, Linkedin, Youtube } from "lucide-react";
import { XIcon } from "./icons";
import { categories, categoryLink, siteInfo } from "../lib/data";

export default function Footer() {
  const [email, setEmail] = useState("");
  const socials = [
    { href: siteInfo.social.youtube, icon: <Youtube size={16} />, label: "YouTube" },
    { href: siteInfo.social.linkedin, icon: <Linkedin size={16} />, label: "LinkedIn" },
    { href: siteInfo.social.github, icon: <Github size={16} />, label: "GitHub" },
    { href: siteInfo.social.twitter, icon: <XIcon />, label: "X" },
  ];
  const linkCls = "text-sm text-muted transition hover:text-brand";
  const titleCls = "mb-5 flex items-center gap-3 text-sm font-bold after:h-px after:w-8 after:bg-brand";

  return (
    <footer className="border-t border-line bg-[#0c0c0c]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-3">
            <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-orange-600 to-orange-500 text-lg font-black">ع</span>
            <span className="text-lg font-extrabold">{siteInfo.name}</span>
          </Link>
          <p className="mt-4 max-w-xs text-xs leading-6 text-muted">{siteInfo.description}</p>
          <div className="mt-5 flex gap-2">
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}
                className="grid size-9 place-items-center rounded-lg bg-white/5 text-muted transition hover:bg-brand hover:text-white">
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className={titleCls}>استكشف</h4>
          <ul className="space-y-3">
            <li><Link to="/" className={linkCls}>الرئيسية</Link></li>
            <li><Link to="/blog" className={linkCls}>المدونة</Link></li>
            <li><Link to="/about" className={linkCls}>من نحن</Link></li>
          </ul>
        </div>

        <div>
          <h4 className={titleCls}>التصنيفات</h4>
          <ul className="space-y-3">
            {categories.slice(0, 4).map((c) => (
              <li key={c.name}><Link to={categoryLink(c.name)} className={linkCls}>{c.name}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className={titleCls}>ابق على اطلاع</h4>
          <p className="mb-4 text-xs leading-6 text-muted">اشترك للحصول على أحدث المقالات والتحديثات.</p>
          <form onSubmit={(e) => { e.preventDefault(); setEmail(""); }} className="space-y-3">
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="أدخل بريدك الإلكتروني"
              className="h-11 w-full rounded-xl border border-line bg-surface px-4 text-xs outline-none placeholder:text-muted focus:border-brand" />
            <button className="btn-primary w-full !rounded-xl">اشترك</button>
          </form>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-muted sm:flex-row sm:px-6">
          <span className="flex items-center gap-1">
            © 2026 {siteInfo.name}. صنع بكل <Heart size={13} className="fill-brand text-brand" /> جميع الحقوق محفوظة.
          </span>
          <span className="flex gap-5"><span>سياسة الخصوصية</span><span>شروط الخدمة</span></span>
        </div>
      </div>
    </footer>
  );
}
