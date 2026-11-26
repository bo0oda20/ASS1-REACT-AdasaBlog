import { useState } from "react";
import { Mail } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setDone(true);
    setEmail("");
  };

  return (
    <section className="px-4 pb-24 sm:px-6">
      <div className="mx-auto max-w-3xl rounded-3xl border border-line bg-surface p-8 text-center sm:p-12">
        <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-orange-600 to-orange-500">
          <Mail size={24} />
        </span>
        <h2 className="mt-6 text-3xl font-extrabold">
          اشترك في <span className="text-gradient">نشرتنا الإخبارية</span>
        </h2>
        <p className="mt-3 text-sm text-muted">احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك الإلكتروني</p>

        {done ? (
          <p className="mt-8 rounded-xl border border-brand/30 bg-brand/10 py-3 text-sm font-bold text-brand">
            تم اشتراكك بنجاح، شكراً لك!
          </p>
        ) : (
          <form onSubmit={submit} className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="أدخل بريدك الإلكتروني"
              className="h-12 flex-1 rounded-xl border border-line bg-ink px-4 text-sm outline-none transition placeholder:text-muted focus:border-brand"
            />
            <button className="btn-primary !rounded-xl">اشترك الآن</button>
          </form>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted">
          <span className="flex items-center gap-2">
            <span className="flex -space-x-2 space-x-reverse">
              {["1507003211169-0a1dd7228f2d", "1472099645785-5658abf4ff4e", "1500648767791-00dcc994a43e"].map((id) => (
                <img key={id} src={`https://images.unsplash.com/photo-${id}?w=48&h=48&fit=crop&crop=face`} alt="" className="size-6 rounded-full border-2 border-surface object-cover" />
              ))}
            </span>
            انضم لـ <b className="text-white">+10,000</b> مصور
          </span>
          <span>بدون إزعاج</span>
          <span>إلغاء الاشتراك في أي وقت</span>
        </div>
      </div>
    </section>
  );
}
