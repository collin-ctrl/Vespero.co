import Image from "next/image";
import { contact } from "@/lib/contact";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative flex min-h-svh flex-col justify-end overflow-hidden bg-ink text-paper"
    >
      <Image
        src="/images/horizon.png"
        alt="A lone hiker walking a mountain ridgeline at dusk beneath the evening star"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[50%_60%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/20"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 pb-16 pt-40 md:px-10 md:pb-24">
        <p
          className="rise font-mono text-xs uppercase tracking-widest text-paper/70"
          style={{ animationDelay: "0.1s" }}
        >
          Clothing · Launching with shirts · Website coming soon
        </p>
        <h1
          id="hero-title"
          className="rise max-w-4xl text-balance text-5xl font-semibold leading-none tracking-tight [font-stretch:112%] md:text-7xl lg:text-8xl"
          style={{ animationDelay: "0.25s" }}
        >
          For those who chase the horizon.
        </h1>
        <p
          className="rise max-w-xl text-pretty text-base leading-relaxed text-paper/80 md:text-lg"
          style={{ animationDelay: "0.4s" }}
        >
          Vespero is a clothing brand built around continuous pursuit,
          adventure, and forward momentum. The full site is on its way. Until
          then, the founder picks up the phone.
        </p>
        <div
          className="rise flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
          style={{ animationDelay: "0.55s" }}
        >
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex items-center justify-center rounded-full bg-paper px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            Email {contact.email}
          </a>
          <a
            href={contact.phoneHref}
            className="inline-flex items-center justify-center rounded-full border border-paper/30 px-6 py-3 text-sm font-semibold text-paper transition-colors hover:border-paper focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            Call {contact.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
