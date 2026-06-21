import Image from "next/image";
import { ContactForm } from "@/app/contact-form";

const focusAreas = [
  "Single-family homes with renovation upside",
  "Small multifamily properties in established neighborhoods",
  "Inherited, vacant, or distressed homes needing a clear exit",
  "Long-term rental assets with durable cash-flow potential",
];

const principles = [
  {
    title: "Local Read",
    text: "Portland block-by-block context guides every offer, renovation plan, and hold strategy.",
  },
  {
    title: "Straight Terms",
    text: "Sellers get clear timelines, practical options, and purchase terms built around the property.",
  },
  {
    title: "Stewardship",
    text: "We improve housing stock with durable materials, measured upgrades, and neighborhood fit.",
  },
];

const process = [
  "Review the property and seller goals",
  "Model repairs, rent, resale, and timeline",
  "Present a direct offer or investment plan",
  "Close, improve, lease, or reposition the asset",
];

const metrics = [
  { value: "Portland", label: "Based and focused" },
  { value: "Residential", label: "Core investment lane" },
  { value: "Direct", label: "Simple acquisition process" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f6f1e8] text-[#17231d]">
      <section className="relative min-h-[92svh] overflow-hidden">
        <Image
          src="/portland-real-estate-hero.png"
          alt="Portland homes overlooking the city skyline"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,28,22,0.86)_0%,rgba(14,28,22,0.64)_42%,rgba(14,28,22,0.16)_72%,rgba(14,28,22,0.04)_100%)]" />
        <div className="relative z-10 flex min-h-[92svh] flex-col">
          <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
            <a
              href="#top"
              className="text-sm font-semibold uppercase tracking-[0.18em] text-[#f9f2df]"
            >
              Nguyen Estates LLC
            </a>
            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-7 text-sm font-medium text-[#f9f2df]/86 md:flex"
            >
              <a className="transition hover:text-white" href="#focus">
                Focus
              </a>
              <a className="transition hover:text-white" href="#approach">
                Approach
              </a>
              <a className="transition hover:text-white" href="#contact">
                Contact
              </a>
            </nav>
          </header>

          <div
            id="top"
            className="mx-auto flex w-full max-w-7xl flex-1 items-center px-5 pb-20 pt-10 sm:px-8 lg:px-10"
          >
            <div className="max-w-3xl text-[#fffaf0]">
              <p className="mb-5 text-sm font-semibold uppercase tracking-[0.22em] text-[#e6c56f]">
                Portland real estate investing
              </p>
              <h1 className="text-5xl font-semibold leading-[1.02] text-balance sm:text-6xl lg:text-7xl">
                Nguyen Estates LLC
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#f9f2df]/88 sm:text-xl">
                We acquire, improve, and hold residential properties across the
                Portland area with a disciplined focus on durable homes,
                transparent transactions, and neighborhood-level value.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#contact"
                  className="inline-flex h-12 items-center justify-center rounded-md bg-[#e6c56f] px-6 text-sm font-bold uppercase tracking-[0.08em] text-[#17231d] transition hover:bg-[#f2d889]"
                >
                  Discuss a Property
                </a>
                <a
                  href="#focus"
                  className="inline-flex h-12 items-center justify-center rounded-md border border-[#fffaf0]/46 px-6 text-sm font-bold uppercase tracking-[0.08em] text-[#fffaf0] transition hover:border-[#fffaf0] hover:bg-white/10"
                >
                  Investment Focus
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="focus"
        className="border-y border-[#d7cdb9] bg-[#fffaf0] px-5 py-16 sm:px-8 lg:px-10"
      >
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.35fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#8d6b21]">
              Acquisition focus
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-normal text-[#17231d] sm:text-4xl">
              Practical opportunities in Portland housing.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-[#566257]">
              Nguyen Estates LLC looks for residential properties where clear
              operations, targeted improvements, and patient ownership can
              produce better outcomes for sellers, residents, and investors.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {focusAreas.map((item) => (
              <div
                key={item}
                className="rounded-md border border-[#d7cdb9] bg-white px-5 py-5 shadow-sm"
              >
                <p className="text-base font-semibold leading-6 text-[#17231d]">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="approach" className="px-5 py-16 sm:px-8 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-3">
            {principles.map((principle) => (
              <article
                key={principle.title}
                className="border-t border-[#9d9079] pt-6"
              >
                <h3 className="text-2xl font-semibold text-[#17231d]">
                  {principle.title}
                </h3>
                <p className="mt-4 text-base leading-7 text-[#566257]">
                  {principle.text}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#1f3329] px-5 py-16 text-[#fffaf0] sm:px-8 lg:px-10 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#e6c56f]">
              How we work
            </p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
              A clear path from first look to finished asset.
            </h2>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {process.map((step, index) => (
              <li
                key={step}
                className="rounded-md border border-white/14 bg-white/[0.06] p-5"
              >
                <span className="text-sm font-semibold text-[#e6c56f]">
                  0{index + 1}
                </span>
                <p className="mt-3 text-lg font-semibold leading-7">{step}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-5 py-16 sm:px-8 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="border-l-2 border-[#c7a54e] pl-5"
            >
              <p className="text-3xl font-semibold text-[#17231d]">
                {metric.value}
              </p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.12em] text-[#687368]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="contact"
        className="border-t border-[#d7cdb9] bg-[#fffaf0] px-5 py-16 sm:px-8 lg:px-10 lg:py-20"
      >
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#8d6b21]">
              Based in Portland
            </p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
              Bring us a property, partnership idea, or acquisition brief.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-[#566257]">
              Share the address, condition, timeline, and what a good outcome
              looks like. We will review the opportunity through a local,
              investment-minded lens.
            </p>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
