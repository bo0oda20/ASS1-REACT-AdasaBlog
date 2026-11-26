import { useEffect } from "react";
import { Link } from "react-router-dom";
import { BookOpen, Check, Github, Handshake, Linkedin, Mail, Newspaper, PenTool, RefreshCw, Target, Users, Zap } from "lucide-react";
import Badge from "../components/Badge";
import { XIcon } from "../components/icons";
import { authors } from "../lib/data";

const stats = [
  { icon: BookOpen, value: "+15", label: "تصنيف" },
  { icon: PenTool, value: "+50", label: "كاتب خبير" },
  { icon: Newspaper, value: "+500", label: "مقالة منشورة" },
  { icon: Users, value: "+2 مليون", label: "قارئ شهرياً" },
];

const values = [
  { icon: Target, title: "الجودة أولاً", text: "محتوى مدروس ومكتوب بخبرة" },
  { icon: Zap, title: "تركيز عملي", text: "أمثلة واقعية يمكنك تطبيقها اليوم" },
  { icon: Handshake, title: "المجتمع", text: "تعلم مع الآلاف من المصورين" },
  { icon: RefreshCw, title: "دائماً محدث", text: "أحدث الاتجاهات وأفضل الممارسات" },
];

export default function About() {
  useEffect(() => { document.title = "من نحن | عدسة"; }, []);
  const social = "grid size-8 place-items-center rounded-lg bg-white/5 text-muted transition hover:bg-brand hover:text-white";

  return (
    <>
      <section className="bg-grid relative overflow-hidden border-b border-line">
        <div className="pointer-events-none absolute -left-40 top-0 size-[500px] rounded-full bg-orange-600/10 blur-[120px]" />
        <div className="relative mx-auto max-w-3xl px-4 py-20 text-center">
          <Badge>من نحن</Badge>
          <h1 className="mt-6 text-4xl font-black leading-[1.5] sm:text-6xl">
            مهمتنا هي <span className="text-gradient">الإعلام والإلهام</span>
          </h1>
          <p className="mt-6 leading-8 text-muted">
            مدونة متخصصة في فن التصوير الفوتوغرافي. نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة ومساعدة المصورين على تنمية مهاراتهم من خلال محتوى عالي الجودة.
          </p>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map(({ icon: Icon, value, label }) => (
              <div key={label} className="flex flex-col items-center rounded-2xl border border-line bg-white/[0.03] px-3 py-5">
                <Icon size={18} className="text-brand" />
                <b className="mt-2 text-xl text-brand">{value}</b>
                <span className="text-xs text-muted">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0f0f0f] py-20">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <h2 className="inline-flex items-center gap-4 text-3xl font-black before:h-7 before:w-1 before:rounded-full before:bg-brand after:h-7 after:w-1 after:rounded-full after:bg-brand">قيمنا</h2>
          <p className="mt-3 text-sm text-muted">المبادئ التي توجه كل ما نقوم بإنشائه</p>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-line bg-surface p-6 transition hover:-translate-y-1 hover:border-brand/50">
                <Icon size={30} className="mx-auto text-brand" />
                <h3 className="mt-4 text-sm font-bold">{title}</h3>
                <p className="mt-2 text-xs text-muted">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-5xl px-4 text-center">
          <Badge>فريقنا</Badge>
          <h2 className="mt-5 text-3xl font-black">تعرف على كتابنا</h2>
          <p className="mt-3 text-sm text-muted">فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع.</p>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {authors.slice(0, 10).map((a) => (
              <div key={a.name} className="rounded-2xl border border-line bg-surface p-6">
                <span className="relative mx-auto block size-[68px]">
                  <img src={a.avatar} alt={a.name} className="size-full rounded-full border-2 border-line object-cover" />
                  <span className="absolute -bottom-0.5 -right-0.5 grid size-5 place-items-center rounded-full border-2 border-surface bg-brand"><Check size={10} strokeWidth={3} /></span>
                </span>
                <h3 className="mt-4 font-bold">{a.name}</h3>
                <p className="mt-1 text-xs text-brand">{a.role}</p>
                <div className="mt-4 flex justify-center gap-2">
                  <a href="#" className={social} aria-label="LinkedIn"><Linkedin size={14} /></a>
                  <a href="#" className={social} aria-label="GitHub"><Github size={14} /></a>
                  <a href="#" className={social} aria-label="X"><XIcon size={14} /></a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-orange-600 via-orange-500 to-amber-500 py-16 text-center">
        <div className="mx-auto max-w-2xl px-4">
          <h2 className="text-3xl font-black">لديك أسئلة؟ دعنا نتحدث!</h2>
          <p className="mt-4 text-sm leading-7 text-white/85">نحب أن نسمع منك. سواء كان لديك سؤال حول محتوانا، أو تريد المساهمة، أو تريد فقط إلقاء التحية، لا تتردد في التواصل.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="mailto:hello@adasah.com" className="inline-flex items-center gap-2 rounded-lg bg-black px-6 py-3 text-sm font-bold transition hover:bg-black/80"><Mail size={16} />تواصل معنا</a>
            <Link to="/blog" className="inline-flex items-center rounded-lg border border-white/60 px-6 py-3 text-sm font-bold transition hover:bg-white/10">تصفح المقالات</Link>
          </div>
        </div>
      </section>
    </>
  );
}
