import type { Metadata } from "next";
import { LoginPage } from "@/components/AuthPages";
export const metadata: Metadata = { title: "تسجيل الدخول · وصل شات", robots: { index: false } };
export default function Page() { return <LoginPage locale="ar" />; }
