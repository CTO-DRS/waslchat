import type { Metadata } from "next";
import { ResetPasswordPage } from "@/components/AuthPages";
export const metadata: Metadata = { title: "تعيين كلمة مرور جديدة · وصل شات", robots: { index: false } };
export default function Page() { return <ResetPasswordPage locale="ar" />; }
