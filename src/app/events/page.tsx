import { EventsModuleClient } from "@/components/modules/EventsModuleClient";
import Link from "next/link";

export const metadata = {
  title: "Events Module | Mall of America Sales Deck",
  description: "Detailed event hosting capabilities, past highlights, and booking CTA",
};

export default function EventsPage() {
  return (
    <>
      <EventsModuleClient />
      <Link
        href="/"
        className="fixed bottom-6 left-6 z-50 rounded-full border border-white/20 bg-black/70 px-5 py-2.5 text-xs uppercase tracking-widest text-white backdrop-blur-md transition hover:border-amber-400/50 hover:text-amber-400"
      >
        ← Back to Deck
      </Link>
    </>
  );
}
