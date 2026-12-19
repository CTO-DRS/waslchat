import type { Metadata } from "next";
import { ResetPasswordPage } from "@/components/AuthPages";
export const metadata: Metadata = { title: "Set a new password · Wasl Chat", robots: { index: false } };
export default function Page() { return <ResetPasswordPage locale="en" />; }
