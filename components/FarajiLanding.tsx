"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { farajiCourses } from "@/lib/farajiCourses";

export default function FarajiLanding() {
  const [live, setLive] = useState<Record<string,{remaining:number;price_toman:number}>>({});
  const [capacityStatus, setCapacityStatus] = useState<"loading" | "ready" | "offline">("loading");
  const refresh = async () => {
    try {
      const r = await fetch("/api/capacity.php", {cache:"no-store", signal:AbortSignal.timeout(8000)});
      if (!r.ok) throw new Error("capacity unavailable");
      const data = await r.json();
      if (!Array.isArray(data)) throw new Error("invalid response");
      const entries = data.map((c:{id:string;remaining:number|string;price_toman:number|string}) => [c.id,{remaining:Number(c.remaining),price_toman:Number(c.price_toman)}] as const);
      const next = Object.fromEntries(entries);
      if (!farajiCourses.every(c => next[c.id] && Number.isInteger(next[c.id].remaining) && next[c.id].remaining >= 0 && Number.isFinite(next[c.id].price_toman) && next[c.id].price_toman > 0)) throw new Error("incomplete capacity data");
      setLive(next); setCapacityStatus("ready");
    } catch { setCapacityStatus("offline"); }
  };
  useEffect(()=>{ void refresh(); const t=setInterval(refresh,15000); return ()=>clearInterval(t); },[]);
  const [selected, setSelected] = useState<string>("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [graduates, setGraduates] = useState(0);
  const statsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let frame = 0;
    const startCounter = () => {
      const start = performance.now();
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const tick = (now: number) => {
        const progress = reduced ? 1 : Math.min((now - start) / 2200, 1);
        setGraduates(Math.round(2350 * (1 - Math.pow(1 - progress, 3))));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) { observer.disconnect(); startCounter(); }
    }, { threshold: 0.15 });
    if (statsRef.current) observer.observe(statsRef.current);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, []);
  const chooseCourse = (title: string) => { setSelected(title); setMessage(""); setSubmitted(false); };
  const priceText = (price: number | null) => price === null ? "شهریه: استعلام" : `${(price / 1_000_000).toLocaleString("fa-IR")} میلیون تومان`;

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(""); setSubmitted(false);
    if (!farajiCourses.some(c => c.title === selected)) { setMessage("لطفاً دوره موردنظر را انتخاب کنید."); return; }
    if (!fullName.trim() || !/^[0-9+۰-۹٠-٩\s-]{8,20}$/.test(phone.trim())) {
      setMessage("لطفاً نام و شماره تماس معتبر وارد کنید."); return;
    }
    if (capacityStatus !== "ready") { setMessage("ارتباط با سامانه ثبت‌نام برقرار نیست. دوباره تلاش کنید."); return; }
    setSending(true);
    try {
      const res = await fetch("/api/requests.php", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(), phone: phone.trim(),
          courseId: farajiCourses.find(c => c.title === selected)?.id,
          courseTitle: selected, courseGroup: "دوره‌های مهندس فرجی",
          requestType: "technical", notes: notes.trim(),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) throw new Error(data.message || "ثبت درخواست انجام نشد.");
      setSubmitted(true); setMessage("درخواست شما ثبت شد؛ برای هماهنگی با شما تماس گرفته می‌شود."); setNotes(""); void refresh();
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "خطایی رخ داده است.");
    } finally { setSending(false); }
  };

  return (
    <div className="faraji-v2" dir="rtl">
      <main>
        <section className="fc-hero" aria-labelledby="fc-hero-title">
          <div className="fc-ambient" aria-hidden="true" />
          <div className="fc-hero-content">
            <div className="fc-copy">
              <span className="fc-label">FIRE & RESCUE TRAINING <span className="fc-label-divider" /> آموزش تخصصی</span>
              <h1 id="fc-hero-title">آموزش حرفه‌ای آتش‌نشانی؛ تجربه‌ای کاربردی و هیجان‌انگیز توسط <em>مهندس حمیدرضا فرجی</em></h1>
              <p className="fc-description">مجموعه دوره‌های تخصصی و عملیاتی با مدرک آتش‌نشانی استان تهران و آموزشگاه کاردو</p>
              <div className="fc-cta-row">
                <a className="fc-cta fc-cta-primary" href="#register" onClick={() => chooseCourse("")}>پیش‌ثبت‌نام <span aria-hidden="true">←</span></a>
                <a className="fc-cta fc-cta-secondary" href="#courses">مشاهده همه دوره‌ها <span aria-hidden="true">↙</span></a>
              </div>

            </div>
            <div className="fc-hero-visual" aria-hidden="true">
              <div className="fc-photo" />
              <span className="fc-photo-edge" />
              <div className="fc-instructor"><span className="fc-instructor-dot"/><span><strong>مهندس حمیدرضا فرجی</strong><small>دوره‌های تخصصی آتش‌نشانی</small></span></div>
            </div>
          </div>
          <div className="fc-summary-band">
            <div className="fc-summary-inner" ref={statsRef}>
              <div><span className="fc-summary-icon" aria-hidden="true">♟</span><span><strong>تعداد دانش‌آموختگان</strong><small className="fc-stat-number" aria-label="۲۳۵۰ نفر">{graduates.toLocaleString("fa-IR")}</small></span></div>
              <div><span className="fc-summary-icon" aria-hidden="true">◷</span><span><strong>مجموع ساعات تدریس</strong><small className="fc-stat-number">۳۷٬۶۰۰ ساعت</small></span></div>
              <div><span className="fc-summary-icon" aria-hidden="true">▦</span><span><strong>مجهزترین مرکز آموزشی پایتخت</strong></span></div>
              <div><span className="fc-summary-icon" aria-hidden="true">✓</span><span><strong>آموزش طبق استانداردهای NFPA</strong></span></div>
            </div>
          </div>
        </section>

        <section className="fv-courses" id="courses" aria-labelledby="fv-course-heading">
          <div className="fv-wrap">
            <div className="fv-heading"><div><span className="fv-kicker">OUR COURSES / ۱۴ مسیر تخصصی</span><h2 id="fv-course-heading">دوره‌ها را <em>کشف کنید.</em></h2><p>برای هر دوره می‌توانید درخواست پیش‌ثبت‌نام خود را ثبت کنید. شهریه هر دوره روی کارت آن درج شده است؛ زمان برگزاری پس از رسیدن تعداد متقاضیان به حد نصاب اعلام خواهد شد.</p></div><span className="fv-total">۱۴ عنوان آموزشی</span></div>
            {capacityStatus !== "ready" && <div className="fv-capacity-notice" role="status"><span>{capacityStatus === "loading" ? "در حال دریافت ظرفیت واقعی…" : "فعلاً ظرفیت پیش‌فرض ۲۵ نفر برای هر دوره نمایش داده می‌شود. پس از اتصال به دیتابیس، ظرفیت واقعی به‌صورت خودکار نمایش داده خواهد شد."}</span><button type="button" onClick={()=>void refresh()}>بررسی مجدد</button></div>}
            <div className="fv-course-grid">
              {farajiCourses.map((course, index) => (
                <article className="fv-course" key={course.id}>
                  <div className="fv-cover"><img src={course.image} alt={`پوستر دوره ${course.title}`} loading="lazy" /><span className="fv-index">{String(index + 1).padStart(2,"0")}</span></div>
                  <div className="fv-course-details fv-course-details-v8">
                    <h3>{course.title}</h3>
                    <div className="fv-course-facts">
                      <div><span>"ظرفیت باقی‌مانده"</span><b>{(live[course.id]?.remaining ?? 25).toLocaleString("fa-IR")} نفر</b></div>
                      <div><span>مدت دوره</span><b>۱۶ ساعت نظری / عملی</b></div>
                      <div><span>محل برگزاری</span><b>تهران</b></div>
                      <hr />
                      <div><span>اقامت</span><b>۱ شب</b></div>
                      <div><span>پذیرایی</span><b>صبحانه + ناهار + شام</b></div>
                    </div>
                    <div className="fv-certificate"><span aria-hidden="true">✓</span> مدرک آتش‌نشانی استان تهران</div>
                    <div className="fv-certificate"><span aria-hidden="true">✓</span> مدرک آکادمی کاردو</div>
                    <div className="fv-price"><span>شهریه</span><b>{priceText(live[course.id]?.price_toman ?? course.priceToman)}</b></div>
                    {live[course.id]?.remaining === 0 ? <span className="fv-closed">تکمیل ظرفیت</span> : <a href="#register" onClick={() => chooseCourse(course.title)}>پیش‌ثبت‌نام <span>←</span></a>}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="fv-about" id="about"><div className="fv-wrap fv-about-grid">
          <div><span className="fv-kicker">LEARN • PRACTICE • RESPOND</span><h2>از شناخت خطر تا <em>اقدام درست.</em></h2></div>
          <div><p>آموزش‌های این مجموعه، رفتار حریق، تکنیک نازل، تهویه، آبرسانی، دستگاه تنفسی، کار با طناب، نجات در چاه، تجهیزات عملیاتی و فرماندهی حوادث را در بر می‌گیرد.</p><a href="#register" onClick={() => chooseCourse("")}>دریافت اطلاعات پیش‌ثبت‌نام <span>↗</span></a></div>
        </div></section>

        <section className="fv-register" id="register" aria-labelledby="fv-register-heading"><div className="fv-wrap fv-register-grid">
          <div className="fv-register-text"><span className="fv-kicker">NEXT STEP / REGISTRATION</span><h2 id="fv-register-heading">برای دوره بعدی<br /><em>آماده‌ای؟</em></h2><p>دوره موردنظرت را انتخاب کن و اطلاعات تماس را وارد کن. درخواست شما ثبت می‌شود و برای هماهنگی با شما تماس می‌گیریم.</p><div className="fv-note">شهریه هر دوره در بخش دوره‌ها نمایش داده شده است. زمان برگزاری پس از رسیدن به حد نصاب اعلام می‌شود.</div></div>
          <form className="fv-form" onSubmit={submit}>
            <div className="fv-form-head"><strong>فرم پیش‌ثبت‌نام دوره</strong><span>ثبت درخواست، بدون پرداخت</span></div>
            <label htmlFor="fv-course">دوره انتخابی</label><select id="fv-course" required value={selected} onChange={e=>setSelected(e.target.value)}><option value="" disabled>انتخاب دوره</option>{farajiCourses.map(c=><option key={c.id} value={c.title} disabled={live[c.id]?.remaining===0}>{c.title}{live[c.id]?.remaining===0?" (تکمیل ظرفیت)":""}</option>)}</select><div className="fv-selected-price" aria-live="polite"><span>شهریه دوره انتخابی</span><strong>{selected ? priceText(live[farajiCourses.find(c=>c.title===selected)?.id ?? ""]?.price_toman ?? farajiCourses.find(c => c.title === selected)?.priceToman ?? null) : "—"}</strong></div>
            <div className="fv-pair"><div><label htmlFor="fv-name">نام و نام خانوادگی</label><input id="fv-name" required autoComplete="name" value={fullName} onChange={e=>setFullName(e.target.value)} placeholder="نام شما" /></div><div><label htmlFor="fv-phone">شماره تماس</label><input id="fv-phone" required autoComplete="tel" inputMode="tel" dir="ltr" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="09xxxxxxxxx" /></div></div>
            <label htmlFor="fv-notes">توضیحات (اختیاری)</label><textarea id="fv-notes" rows={3} value={notes} onChange={e=>setNotes(e.target.value)} placeholder="شهر یا سوال شما" />
            <button type="submit" disabled={sending || capacityStatus !== "ready" || !selected || live[farajiCourses.find(c=>c.title===selected)?.id ?? ""]?.remaining===0}>{sending ? "در حال ارسال…" : "ثبت پیش‌ثبت‌نام ←"}</button>
            {capacityStatus !== "ready" && <p className="fv-error">ثبت درخواست پس از اتصال به دیتابیس فعال می‌شود.</p>}
            {message && <p role="status" className={submitted ? "fv-success" : "fv-error"}>{message}</p>}
            <small>اطلاعات شما تنها برای هماهنگی درخواست دوره استفاده می‌شود.</small>
          </form>
        </div></section>
      </main>
      <footer className="fv-footer fv-footer-minimal" aria-label="بازگشت به فهرست دوره‌های آکادمی">
        <Link href="/" className="fv-all-courses-link">همه دوره‌ها <span aria-hidden="true">←</span></Link>
      </footer>
    </div>
  );
}
