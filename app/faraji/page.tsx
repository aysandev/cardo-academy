import type { Metadata } from "next";
import FarajiLanding from "@/components/FarajiLanding";

export const metadata: Metadata = {
 title: "دوره‌های تخصصی آتش‌نشانی مهندس فرجی | آکادمی کاردو",
 description: "معرفی دوره‌های رفتارشناسی حریق، تکنیک نازل، تهویه، آبرسانی، نجات و سایر آموزش‌های تخصصی مهندس فرجی. پیش‌ثبت‌نام دوره‌های تخصصی و عملیاتی.",
};
export default function Page() { return <FarajiLanding />; }
