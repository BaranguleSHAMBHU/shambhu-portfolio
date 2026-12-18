// Direct navigation to / serves public/portfolio/index.html via the Next rewrite.
// Client-side navigation from another Next route can use this fallback.
import { redirect } from "next/navigation";
export default function Home() {
  redirect("/portfolio/index.html");
}
