import { contact } from "@/lib/contact";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-paper text-ink"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-24 md:px-10 md:py-32">
        <div className="flex flex-col gap-6">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Wholesale, press, or just curious
          </p>
          <h2
            id="contact-title"
            className="max-w-3xl text-balance text-4xl font-semibold leading-tight tracking-tight [font-stretch:112%] md:text-6xl"
          >
            Talk to us before the doors open.
          </h2>
        </div>

        <div className="flex flex-col border-t border-ink">
          <a
            href={`mailto:${contact.email}`}
            className="group flex flex-col gap-2 border-b border-border py-8 transition-colors hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold md:flex-row md:items-baseline md:justify-between"
          >
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Email
            </span>
            <span className="break-all text-2xl font-semibold tracking-tight md:text-5xl">
              {contact.email}
            </span>
          </a>
          <a
            href={contact.phoneHref}
            className="group flex flex-col gap-2 border-b border-border py-8 transition-colors hover:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold md:flex-row md:items-baseline md:justify-between"
          >
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Phone
            </span>
            <span className="text-2xl font-semibold tracking-tight md:text-5xl">
              {contact.phoneDisplay}
            </span>
          </a>
        </div>

        <p className="leading-relaxed text-muted-foreground">
          You&apos;ll hear back from {contact.name}, {contact.role}.
        </p>
      </div>
    </section>
  );
}
