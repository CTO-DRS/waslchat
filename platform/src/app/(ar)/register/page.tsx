import type { Metadata } from "next";
import { RegisterPage } from "@/components/AuthPages";
export const metadata: Metadata = { title: "إنشاء حساب · وصل شات", robots: { index: false } };
export default function Page() { return <RegisterPage locale="ar" />; }
