import { notFound } from "next/navigation";
// Catch-all so unknown paths render the branded Arabic 404 with a real
// 404 status (route-group not-found alone does not catch unmatched URLs).
export default function CatchAll() { notFound(); }
