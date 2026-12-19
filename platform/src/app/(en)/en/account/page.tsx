import type { Metadata } from "next";
import { AccountPage } from "@/components/AuthPages";
export const metadata: Metadata = { title: "My account · وصل شات", robots: { index: false } };
export default function Page() { return <AccountPage locale="en" />; }
