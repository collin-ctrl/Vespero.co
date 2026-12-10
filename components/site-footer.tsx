import { Wordmark } from "@/components/wordmark";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 pb-10 pt-20 md:px-10">
        <Wordmark className="text-4xl md:text-7xl" animateStar />
        <div className="flex flex-col gap-2 border-t border-paper/15 pt-6 text-sm text-paper/60 md:flex-row md:justify-between">
          <p>For those who chase the horizon.</p>
          <p>&copy; 2026 Vespero. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
