import { Star } from "@/components/wordmark";

type Status = "done" | "active" | "next";

const steps: { label: string; detail: string; status: Status }[] = [
  {
    label: "The name and the mark",
    detail: "Vespero, with the star over the O.",
    status: "done",
  },
  {
    label: "First run of shirts",
    detail: "Fabrics, fits, and the first designs.",
    status: "active",
  },
  {
    label: "vespero.co",
    detail: "The full site and the first drop.",
    status: "next",
  },
];

const statusLabel: Record<Status, string> = {
  done: "Done",
  active: "In progress",
  next: "Coming soon",
};

export function LaunchLog() {
  return (
    <section
      id="launch"
      aria-labelledby="launch-title"
      className="bg-ink text-paper"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-6 py-24 md:flex-row md:items-center md:gap-20 md:px-10 md:py-32">
        <div className="flex flex-1 flex-col gap-6">
          <p className="font-mono text-xs uppercase tracking-widest text-stone">
            Website coming soon
          </p>
          <h2
            id="launch-title"
            className="text-balance text-4xl font-semibold leading-tight tracking-tight [font-stretch:112%] md:text-6xl"
          >
            The full site is on its way.
          </h2>
          <p className="max-w-md text-pretty leading-relaxed text-paper/70">
            We&apos;re building it the same way we&apos;re building the
            clothes: one step at a time, no shortcuts. Here&apos;s where things
            stand.
          </p>
        </div>

        <div className="flex-1 rounded-lg border border-paper/15 bg-paper/[0.03]">
          <div className="flex items-center justify-between border-b border-paper/15 px-6 py-4">
            <span className="font-mono text-xs uppercase tracking-widest text-stone">
              Launch log
            </span>
            <span className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-paper/70">
              <Star className="glint size-3 text-gold" />
              Live
            </span>
          </div>
          <ol className="flex flex-col">
            {steps.map((step) => (
              <li
                key={step.label}
                className="flex items-start justify-between gap-6 border-b border-paper/10 px-6 py-5 last:border-b-0"
              >
                <div className="flex flex-col gap-1">
                  <span className="font-semibold">{step.label}</span>
                  <span className="text-sm leading-relaxed text-paper/60">
                    {step.detail}
                  </span>
                </div>
                <span
                  className={`shrink-0 rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-widest ${
                    step.status === "done"
                      ? "bg-paper/10 text-paper/70"
                      : step.status === "active"
                        ? "bg-gold/15 text-gold"
                        : "border border-paper/20 text-paper"
                  }`}
                >
                  {statusLabel[step.status]}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
