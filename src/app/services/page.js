import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

export const metadata = {
  title: "Services | Salaam Ridwat",
  description:
    "Personal websites, professional portfolios and custom website development.",
};

const services = [
  {
    number: "01",
    title: "Personal Websites",
    tagline: "A place that is entirely yours.",
    description:
      "Bring your story, experience, achievements and professional identity together in one place.",
    suitable: "Academics, authors, consultants and professionals",
    includes: [
      "Personal biography",
      "Experience and achievements",
      "Publications and projects",
      "Contact information",
    ],
  },
  {
    number: "02",
    title: "Professional Portfolios",
    tagline: "Let your work speak.",
    description:
      "Showcase your projects, creative work and experience through a website that reflects your style.",
    suitable: "Designers, photographers, writers and creatives",
    includes: [
      "Project galleries",
      "Work and publications",
      "Professional background",
      "Enquiry information",
    ],
  },
  {
    number: "03",
    title: "Custom Websites",
    tagline: "Built around what you need.",
    description:
      "A website with additional features and functionality, designed around your particular requirements.",
    suitable: "Individuals and organisations with specific needs",
    includes: [
      "Custom page layouts",
      "Blog and article publishing",
      "Content management",
      "Custom functionality",
    ],
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-[#F8F7F3] text-[#172B36]">
      <SiteHeader />

      {/* INTRODUCTION */}
      <section className="relative overflow-hidden">
        <div className="absolute right-0 top-0 hidden h-full w-[30%] bg-[#E9ECE8] lg:block" />

        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-20 sm:px-8 sm:pb-20 sm:pt-28 lg:px-12">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B78C3B]">
            What I offer
          </p>

          <h1 className="mt-5 max-w-4xl font-serif text-5xl font-medium leading-[1.05] tracking-tight text-[#173F5F] sm:text-7xl">
            A website built around you.
          </h1>

          <p className="mt-7 max-w-xl text-sm leading-8 text-[#51606E]">
            Whether you want to showcase your work, share your experience
            or establish your online presence, there's a website for that.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section className="border-y border-[#DDE2E6] bg-white">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-12">

          <div className="grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.number}
                className="flex flex-col border border-[#DDE2E6] bg-[#F8F7F3] p-7 sm:p-8"
              >
                <span className="font-serif text-3xl text-[#B78C3B]">
                  {service.number}
                </span>

                <h2 className="mt-7 font-serif text-2xl font-medium text-[#173F5F]">
                  {service.title}
                </h2>

                <p className="mt-2 font-serif text-lg text-[#8A6A1C]">
                  {service.tagline}
                </p>

                <p className="mt-4 text-[13px] leading-7 text-[#51606E]">
                  {service.description}
                </p>

                <div className="mt-7 border-t border-[#DDE2E6] pt-5">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8A6A1C]">
                    What it can include
                  </p>

                  <ul className="mt-4 space-y-3">
                    {service.includes.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-xs text-[#51606E]"
                      >
                        <span className="text-[#B78C3B]">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="mt-auto border-t border-[#DDE2E6] pt-5 text-[10px] leading-6 text-[#687784]">
                  <span className="font-semibold text-[#173F5F]">
                    Ideal for:{" "}
                  </span>
                  {service.suitable}
                </p>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* ONGOING SUPPORT */}
      <section className="bg-[#E9ECE8]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-5 py-14 sm:px-8 md:flex-row md:items-center lg:px-12">

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B78C3B]">
              Beyond the launch
            </p>

            <h2 className="mt-3 font-serif text-3xl text-[#173F5F] sm:text-4xl">
              Need a hand after launch?
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-[#51606E]">
              I also offer website maintenance, content updates and
              ongoing technical support.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 border-b border-[#D6A84B] pb-2 text-xs font-semibold text-[#173F5F] hover:text-[#8A6A1C]"
          >
            Ask about ongoing support ↗
          </Link>

        </div>
      </section>

      {/* CONTACT */}
      <section className="bg-[#173F5F] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-end">

          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E5C47C]">
              Have something in mind?
            </p>

            <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
              Let's find the right website for you.
            </h2>
          </div>

          <Link
            href="/contact"
            className="inline-flex min-h-[52px] shrink-0 items-center gap-3 bg-[#D6A84B] px-6 text-xs font-semibold text-[#173F5F] transition hover:bg-[#E8CB8C]"
          >
            Let's talk ↗
          </Link>

        </div>
      </section>

      <SiteFooter />
    </main>
  );
}