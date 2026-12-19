import type { Metadata } from "next";
import { RegisterPage } from "@/components/AuthPages";
export const metadata: Metadata = { title: "Create My account · وصل شات", robots: { index: false } };
export default function Page() { return <RegisterPage locale="en" />; }
