import { Link, NavLink } from "react-router-dom";
import { Aperture, Search } from "lucide-react";
import { siteInfo } from "../lib/data";

const links = [
  { to: "/", label: "الرئيسية", end: true },
  { to: "/blog", label: "المدونة" },
  { to: "/about", label: "من نحن" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 md:h-20">
        <Link to="/" className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full border-2 border-brand/70 text-gold">
            <Aperture size={22} />
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-extrabold">{siteInfo.name}</span>
            <span className="hidden text-[11px] text-brand sm:block">{siteInfo.tagline}</span>
          </span>
        </Link>

        <nav className="flex items-center gap-1 rounded-full border border-line bg-surface/80 p-1">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `rounded-full px-3 py-1.5 text-xs font-bold transition sm:px-5 sm:text-sm ${
                  isActive ? "bg-brand text-white" : "text-muted hover:text-white"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link to="/blog" aria-label="بحث" className="text-muted transition hover:text-white">
            <Search size={18} />
          </Link>
          <Link to="/blog" className="btn-primary hidden !px-5 !py-2 sm:inline-flex">
            ابدأ القراءة
          </Link>
        </div>
      </div>
    </header>
  );
}
