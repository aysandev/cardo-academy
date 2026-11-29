import Link from "next/link";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Courses from "@/components/Courses";
import WhyKardo from "@/components/WhyKardo";
import Partners from "@/components/Partners";

export default function Home() {
  return (
    <main
      dir="rtl"
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-[#E0F2FE]
        text-[#14263b]
      "
    >
      {/* Calm light canvas: the existing course and instructor sections stay intact. */}
      <div className="pointer-events-none fixed inset-0 -z-20 bg-gradient-to-b from-[#E0F2FE] via-[#DDF2FF] to-[#E0F2FE]" />
      <Navbar />

      <div className="relative">
        <Hero />

        <div
          className="
            pointer-events-none
            h-6
            bg-gradient-to-b
            from-transparent
            via-[#D7ECFC]/60
            to-[#E0F2FE]

            sm:h-8
            lg:h-10
          "
        />

        <section className="cardo-faraji-teaser" aria-labelledby="faraji-teaser-title">
          <div className="cardo-faraji-teaser-inner">
            <div>
              <span className="cardo-faraji-kicker">دوره‌های تخصصی آتش‌نشانی</span>
              <h2 id="faraji-teaser-title">مسیر آموزشی مهندس حمیدرضا فرجی</h2>
              <p>۱۴ دوره مهارتی با پوسترهای اختصاصی؛ مشاهده سرفصل‌ها، قیمت اعلام‌شده و ثبت درخواست شرکت در یک صفحه.</p>
            </div>
            <Link href="/faraji" className="cardo-faraji-teaser-link">مشاهده دوره‌های مهندس فرجی <span aria-hidden="true">←</span></Link>
          </div>
        </section>

        <section
          className="
            relative
            overflow-hidden
            bg-[#E0F2FE]
          "
        >
          <Courses />

          <WhyKardo />

          {/* ============================================
              مشتریان ما
          ============================================= */}
          <div
            id="partners"
            className="scroll-mt-[120px]"
          >
            <Partners />
          </div>
        </section>
      </div>
    </main>
  );
}
