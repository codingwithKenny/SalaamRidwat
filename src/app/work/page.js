import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

export const metadata = {
  title: "My Work | Salaam Ridwat",
  description:
    "Explore websites and digital platforms built by Ridwat.",
};

const featuredProjects = [
  {
    number: "01",
    category: "Scholarship discovery platform",
    title: "ScholarshipGround",
    description:
      "A platform helping students discover scholarship opportunities worldwide, explore eligibility information and find opportunities that match their goals.",
    image: "/sg.png",
    href: "https://www.scholarshipground.com",
  },
  {
    number: "02",
    category: "Publication website",
    title: "Ife Journal of Politics",
    description:
      "A digital home for an academic journal, bringing publications, editorial information and author resources together.",
    details:
      "Includes article publishing, editorial information, author guidelines and an administrative system.",
    image: "/ifj.png",
    href: "https://ifejournalofpolitics.com",
  },
];

const otherProjects = [
  {
    number: "03",
    category: "Foundation website",
    title: "Oyekan Foundation",
    description:
      "A website presenting the foundation, its mission and activities.",
    image: "/websample.png",
  },
  {
    number: "04",
    category: "School website",
    title: "Muslim Group of Schools",
    description:
      "An online presence presenting the school's information and services.",
    image: "/sample6.png",
  },
];

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-[#F8F7F3] text-[#172B36]">
      <SiteHeader />

      {/* INTRODUCTION */}
      <section className="relative overflow-hidden">
        <div className="absolute right-0 top-0 hidden h-full w-[30%] bg-[#E9ECE8] lg:block" />

        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-20 sm:px-8 sm:pb-20 sm:pt-28 lg:px-12">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B78C3B]">
            Selected work
          </p>

          <h1 className="mt-5 max-w-4xl font-serif text-5xl font-medium leading-[1.05] tracking-tight text-[#173F5F] sm:text-7xl">
            A little of what I've built.
          </h1>

          <p className="mt-7 max-w-xl text-sm leading-8 text-[#51606E]">
            Websites and digital experiences, each built around a purpose.
          </p>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="border-y border-[#DDE2E6] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

          <div className="mb-10">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B78C3B]">
              Featured projects
            </p>
          </div>

          <div className="space-y-16">
            {featuredProjects.map((project) => (
              <article
                key={project.number}
                className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14"
              >
                {/* PROJECT IMAGE */}
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group block overflow-hidden border border-[#DDE2E6] bg-[#F8F7F3] p-2"
                >
                  <img
                    src={project.image}
                    alt={`${project.title} website preview`}
                    className="aspect-[1.35/1] w-full object-cover object-top transition duration-500 group-hover:scale-[1.025]"
                  />
                </a>

                {/* PROJECT DETAILS */}
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-serif text-xl text-[#B78C3B]">
                      {project.number}
                    </span>

                    <span className="h-px w-8 bg-[#D6A84B]" />

                    <p className="text-[9px] font-semibold uppercase tracking-[0.17em] text-[#8A6A1C]">
                      {project.category}
                    </p>
                  </div>

                  <h2 className="mt-5 font-serif text-3xl font-medium leading-tight text-[#173F5F] sm:text-4xl">
                    {project.title}
                  </h2>

                  <p className="mt-5 text-sm leading-8 text-[#51606E]">
                    {project.description}
                  </p>

                  {project.details && (
                    <p className="mt-3 text-xs leading-7 text-[#687784]">
                      {project.details}
                    </p>
                  )}

                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-7 inline-flex min-h-[46px] items-center gap-3 bg-[#173F5F] px-6 text-xs font-semibold text-white transition hover:bg-[#0F2D45]"
                  >
                    Visit website ↗
                  </a>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* MORE PROJECTS */}
      <section className="bg-[#E9ECE8] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

          <div className="mb-10">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B78C3B]">
              More projects
            </p>

            <h2 className="mt-4 font-serif text-3xl font-medium text-[#173F5F] sm:text-4xl">
              Other work I've done.
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {otherProjects.map((project) => (
              <article
                key={project.number}
                className="border border-[#DDE2E6] bg-white p-3"
              >
                <div className="overflow-hidden bg-[#F8F7F3]">
                  <img
                    src={project.image}
                    alt={`${project.title} website preview`}
                    className="aspect-[1.3/1] w-full object-cover object-top"
                  />
                </div>

                <div className="px-4 pb-5 pt-6 sm:px-5">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.17em] text-[#8A6A1C]">
                    {project.category}
                  </p>

                  <h3 className="mt-3 font-serif text-2xl font-medium text-[#173F5F]">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-[13px] leading-7 text-[#51606E]">
                    {project.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section className="bg-[#173F5F] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-end">

          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E5C47C]">
              Your project could be next
            </p>

            <h2 className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
              Have something you'd like to build?
            </h2>
          </div>

          <Link
            href="/contact"
            className="inline-flex min-h-[52px] shrink-0 items-center gap-3 bg-[#D6A84B] px-6 text-xs font-semibold text-[#173F5F] transition hover:bg-[#E8CB8C]"
          >
            Let's talk about it ↗
          </Link>

        </div>
      </section>

      <SiteFooter />
    </main>
  );
}