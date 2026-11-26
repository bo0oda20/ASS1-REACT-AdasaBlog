import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Aperture, ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  useEffect(() => { document.title = "الصفحة غير موجودة | عدسة"; }, []);

  return (
    <section className="bg-grid relative flex min-h-[calc(100vh-80px)] items-center justify-center overflow-hidden px-4 py-20">
      <div className="pointer-events-none absolute left-1/2 top-1/3 size-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-600/15 blur-[120px]" />
      <div className="relative text-center">
        <div dir="ltr" className="flex items-center justify-center gap-2 text-[8rem] font-black leading-none sm:text-[12rem]">
          <span className="text-gradient">4</span>
          <Aperture className="spin-slow size-24 text-brand sm:size-40" strokeWidth={1.5} />
          <span className="text-gradient">4</span>
        </div>
        <h1 className="mt-8 text-3xl font-black sm:text-4xl">الصفحة غير موجودة</h1>
        <p className="mx-auto mt-4 max-w-md text-muted">
          يبدو أن هذه اللقطة خارج الإطار. الرابط الذي زرته غير صحيح أو تم نقل الصفحة.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn-primary"><Home size={16} />العودة للرئيسية</Link>
          <Link to="/blog" className="btn-outline">تصفح المقالات <ArrowLeft size={16} /></Link>
        </div>
      </div>
    </section>
  );
}
