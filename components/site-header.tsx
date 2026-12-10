import { Wordmark } from "@/components/wordmark";
import { contact } from "@/lib/contact";

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-20">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 md:px-10">
        <a href="#top" aria-label="Vespero, back to top" className="text-paper">
          <Wordmark className="text-base md:text-lg" />
        </a>
        <div className="flex items-center gap-4">
          <span className="hidden items-center gap-2 font-mono text-xs uppercase tracking-widest text-paper/70 sm:flex">
            <span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />
            Website coming soon
          </span>
          <a
            href={`mailto:${contact.email}`}
            className="rounded-full border border-paper/30 px-4 py-2 text-sm font-medium text-paper transition-colors hover:bg-paper hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            Get in touch
          </a>
        </div>
      </div>
    </header>
  );
}
