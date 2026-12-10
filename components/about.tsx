import Image from "next/image";

const beliefs = [
  {
    title: "Built for the next push",
    body: "Clothes made to keep moving with you, from the trailhead to the work that gets you there.",
  },
  {
    title: "The chase has no off-switch",
    body: "Adventure isn't an escape from the rest of your life. It's the same drive, pointed somewhere new.",
  },
  {
    title: "Starting with shirts",
    body: "One thing, done right, before anything else. Our first run is in the works now.",
  },
];

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="bg-paper text-ink"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-16 px-6 py-24 md:px-10 md:py-32">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="flex max-w-3xl flex-col gap-6">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Vespero, from the Latin for evening star
            </p>
            <h2
              id="about-title"
              className="text-balance text-4xl font-semibold leading-tight tracking-tight [font-stretch:112%] md:text-6xl"
            >
              A fixed point to navigate by. Not a destination.
            </h2>
          </div>
          <p className="max-w-sm text-pretty leading-relaxed text-muted-foreground">
            The evening star is the first light that shows up when the day is
            done, and the one you steer by after that. That&apos;s the idea
            behind everything we make.
          </p>
        </div>

        <div className="flex flex-col gap-10 md:flex-row md:gap-16">
          <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-muted md:w-5/12">
            <Image
              src="/images/shirt.png"
              alt="A folded black Vespero t-shirt with a small white star on the chest, resting on a granite rock"
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
          </div>

          <ul className="flex flex-1 flex-col">
            {beliefs.map((belief) => (
              <li
                key={belief.title}
                className="flex flex-col gap-2 border-t border-border py-8 first:pt-0 first:border-t-0 md:first:pt-8 md:first:border-t"
              >
                <h3 className="text-xl font-semibold tracking-tight md:text-2xl">
                  {belief.title}
                </h3>
                <p className="max-w-md leading-relaxed text-muted-foreground">
                  {belief.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
