import Link from "next/link";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";

const projects = [
  {
    number: "01",
    category: "Publication website",
    title: "Ife Journal of Politics",
    description:
      "A digital home for an academic journal, bringing publications and editorial information together.",
    image: "/ifj.png",
    href: "https://ifejournalofpolitics.com",
  },
  {
    number: "02",
    category: "Foundation website",
    title: "Oyekan Foundation",
    description:
      "A website presenting the foundation, its mission and activities.",
    image: "/oyekan.png",
    href: "https://oyekan-foundation.vercel.app/",
  },
  {
    number: "03",
    category: "School website",
    title: "Muslim Group of Schools",
    description:
      "An online presence presenting the school's information and services.",
    image: "/sample6.png",
    href: "https://muslimgroupofschools.com",
  },
];

const steps = [
  {
    number: "01",
    title: "Tell me about your work",
    description:
      "We'll discuss what you do and what you'd like your website to achieve.",
  },
  {
    number: "02",
    title: "I'll bring it to life",
    description:
      "I design and build a website around your work, content and preferences.",
  },
  {
    number: "03",
    title: "Review and launch",
    description:
      "You review the finished website before we get it ready to go live.",
  },
];

export default function Home() {
  return (
    <main
      id="top"
      className="min-h-screen bg-[#F8F7F3] text-[#172B36]"
    >
      <SiteHeader />

      {/* 01. HERO */}
      <section className="relative overflow-hidden bg-[#F8F7F3]">
        <div className="absolute right-0 top-0 hidden h-full w-[34%] bg-[#E9ECE8] lg:block" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-12 lg:py-28">

          <div className="relative z-10">
            <div className="mb-8 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[#D6A84B]" />

              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#173F5F]">
                Website design & development
              </p>
            </div>

            <h1 className="max-w-[680px] font-serif text-[3.4rem] font-medium leading-[1.04] tracking-[-0.055em] text-[#173F5F] sm:text-6xl lg:text-[5.1rem]">
              Your work deserves a{" "}
              <span className="text-[#B78C3B]">home</span> of its own.
            </h1>

            <p className="mt-7 max-w-[475px] text-[15px] leading-8 text-[#51606E] sm:text-base">
              Thoughtfully designed websites for individuals and
              professionals who want a place of their own to share what they
              do.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <Link
                href="/contact"
                className="inline-flex min-h-[51px] items-center gap-4 bg-[#173F5F] px-6 text-[13px] font-semibold text-white transition hover:bg-[#0F2D45]"
              >
                Let's build your website
                <span className="text-[#E5C47C]">↗</span>
              </Link>

              <Link
                href="/work"
                className="border-b border-[#AEB7BB] pb-2 text-[13px] font-medium text-[#173F5F] transition hover:border-[#D6A84B]"
              >
                Explore my work
              </Link>
            </div>
          </div>

          {/* FEATURED PROJECT */}
          <div className="relative mx-auto w-full max-w-[570px] lg:ml-auto">
            <div className="absolute -right-4 -top-5 h-28 w-28 bg-[#D6A84B] sm:-right-6 sm:-top-6 sm:h-36 sm:w-36" />

            <div className="relative bg-[#173F5F] p-3 shadow-xl sm:p-4">
              <div className="flex items-center justify-between px-2 pb-4 text-[9px] uppercase tracking-[0.17em] text-white/70">
                <span>Selected work</span>
                <span>01 / 03</span>
              </div>

              <a
                href="https://ifejournalofpolitics.com"
                target="_blank"
                rel="noreferrer"
                className="block overflow-hidden bg-white"
              >
                <img
                  src="/ifj.png"
                  alt="Ife Journal of Politics website"
                  className="aspect-[1.15/1] w-full object-cover object-top transition duration-500 hover:scale-[1.025]"
                />
              </a>

              <div className="flex items-end justify-between gap-3 px-2 pb-2 pt-5">
                <div>
                  <p className="text-[9px] uppercase tracking-[0.18em] text-[#E5C47C]">
                    Publication website
                  </p>

                  <h2 className="mt-1 font-serif text-xl text-white sm:text-2xl">
                    Ife Journal of Politics
                  </h2>
                </div>

                <a
                  href="https://ifejournalofpolitics.com"
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 text-[11px] text-white/80 hover:text-[#E5C47C]"
                >
                  Visit ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02. MORE THAN A WEBSITE */}
      <section className="border-y border-[#DDE2E6] bg-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 sm:py-24 md:grid-cols-2 md:items-center lg:px-12">

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B78C3B]">
              More than a website
            </p>

            <h2 className="mt-5 max-w-xl font-serif text-4xl font-medium leading-[1.1] tracking-tight text-[#173F5F] sm:text-5xl">
              Your work is out there. But does it all come together?
            </h2>
          </div>

          <div className="max-w-xl">
            <p className="font-serif text-2xl leading-snug text-[#173F5F] sm:text-3xl">
              Your experience, ideas and achievements deserve a place beyond
              social media.
            </p>

            <p className="mt-5 text-[14px] leading-8 text-[#51606E]">
              Your publications might be on one platform, your achievements
              on another, and your professional story somewhere else.
            </p>

            <p className="mt-4 text-[14px] leading-8 text-[#51606E]">
              Your own website brings everything together, giving people one
              place to explore your work and learn more about you.
            </p>
          </div>
        </div>
      </section>

      {/* 03. MEET RIDWAT */}
      <section className="bg-[#F0F1ED] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 md:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-12">

          {/* YOUR PHOTOGRAPH */}
          <div className="relative mx-auto w-full max-w-[430px] md:mx-0">
            <div className="absolute -left-4 -top-4 h-24 w-24 border-l-2 border-t-2 border-[#D6A84B] sm:-left-6 sm:-top-6 sm:h-32 sm:w-32" />

            <div className="relative overflow-hidden bg-white p-2 shadow-lg">
              <img
                src="/Ridwat.jpg"
                alt="Ridwat, website designer and developer"
                className="aspect-[4/5] w-full object-cover object-center"
              />
            </div>

            <div className="absolute -bottom-5 -right-5 flex items-center gap-3 bg-[#173F5F] px-5 py-4 text-white shadow-lg">
              <span className="font-serif text-xl text-[#D6A84B]">SR.</span>

              <div>
                <p className="text-[11px] font-semibold">
                  Salaam Ridwat
                </p>
                <p className="mt-0.5 text-[9px] text-white/65">
                  Web designer & developer
                </p>
              </div>
            </div>
          </div>

          {/* INTRODUCTION */}
          <div className="relative z-10">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B78C3B]">
              A little about me
            </p>

            <h2 className="mt-5 font-serif text-4xl font-medium tracking-tight text-[#173F5F] sm:text-5xl">
              Hi, I'm Ridwat.
            </h2>

            <p className="mt-6 max-w-xl text-[14px] leading-8 text-[#51606E]">
              I'm a web developer who enjoys turning ideas into useful,
              thoughtfully made websites.
            </p>

            <p className="mt-4 max-w-xl text-[14px] leading-8 text-[#51606E]">
              I work with individuals and organisations to create websites
              that present their work clearly, feel good to use and make it
              easier for people to connect with them.
            </p>

            <p className="mt-4 max-w-xl text-[14px] leading-8 text-[#51606E]">
              I believe a good website should be well considered, easy to
              navigate and simple for its owner to manage.
            </p>

            <Link
              href="/about"
              className="mt-7 inline-flex items-center gap-2 border-b border-[#D6A84B] pb-2 text-[12px] font-semibold text-[#173F5F] transition hover:text-[#8A6A1C]"
            >
              More about me ↗
            </Link>
          </div>
        </div>
      </section>

      {/* 04. THE PROCESS */}
      <section className="bg-[#F8F7F3] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B78C3B]">
              Working together
            </p>

            <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.1] tracking-tight text-[#173F5F] sm:text-5xl">
              The path to your new website.
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-[#51606E]">
              From the first conversation to launch, I'll make the process
              straightforward.
            </p>
          </div>

          <div className="mt-12 grid gap-8 border-y border-[#DDE2E6] md:grid-cols-3 md:divide-x md:divide-[#DDE2E6]">
            {steps.map((step) => (
              <article
                key={step.number}
                className="py-8 first:md:pl-0 md:px-7 md:py-10"
              >
                <span className="font-serif text-4xl text-[#B78C3B]">
                  {step.number}
                </span>

                <h3 className="mt-6 font-serif text-2xl font-medium text-[#173F5F]">
                  {step.title}
                </h3>

                <p className="mt-4 max-w-sm text-[13px] leading-7 text-[#51606E]">
                  {step.description}
                </p>
              </article>
            ))}
          </div>

          <Link
            href="/services"
            className="mt-9 inline-flex items-center gap-2 text-[12px] font-semibold text-[#173F5F] underline decoration-[#D6A84B] decoration-2 underline-offset-4"
          >
            Explore the services ↗
          </Link>
        </div>
      </section>

      {/* 05. SELECTED WORK */}
      <section className="border-y border-[#DDE2E6] bg-[#E9ECE8] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B78C3B]">
                Selected projects
              </p>

              <h2 className="mt-5 font-serif text-4xl font-medium tracking-tight text-[#173F5F] sm:text-5xl">
                A little of what I've built.
              </h2>
            </div>

            <Link
              href="/work"
              className="text-xs font-semibold text-[#173F5F] underline decoration-[#D6A84B] decoration-2 underline-offset-4"
            >
              Explore all projects ↗
            </Link>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article key={project.number}>
                <div className="overflow-hidden border border-[#DDE2E6] bg-white p-2">
                  <img
                    src={project.image}
                    alt={`${project.title} website preview`}
                    className="aspect-[1.18/1] w-full object-cover object-top transition duration-500 hover:scale-[1.025]"
                  />
                </div>

                <p className="mt-5 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#8A6A1C]">
                  {project.category}
                </p>

                <h3 className="mt-2 font-serif text-2xl font-medium text-[#173F5F]">
                  {project.title}
                </h3>

                <p className="mt-3 text-[12px] leading-6 text-[#51606E]">
                  {project.description}
                </p>

                {project.href && (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-2 border-b border-[#D6A84B] pb-1 text-[11px] font-semibold text-[#173F5F]"
                  >
                    Visit website ↗
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 06. THE RESULT */}
      <section className="bg-white py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 md:grid-cols-2 lg:gap-20 lg:px-12">

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B78C3B]">
              Imagine what's possible
            </p>

            <h2 className="mt-5 max-w-xl font-serif text-4xl font-medium leading-[1.1] tracking-tight text-[#173F5F] sm:text-5xl">
              A website you'll be proud to share.
            </h2>

            <p className="mt-6 max-w-lg text-[14px] leading-8 text-[#51606E]">
              One place to send when someone wants to know more about your
              work, your experience or what you do.
            </p>

            <p className="mt-4 max-w-lg text-[14px] leading-8 text-[#51606E]">
              A website that feels like you, presents your work the way it
              deserves and gives visitors a clear way to connect.
            </p>
          </div>

          <div className="border border-[#DDE2E6] bg-[#F8F7F3] p-3 shadow-lg">
            <img
              src="/sg.png"
              alt="Example of a completed website"
              className="aspect-[1.2/1] w-full object-cover object-top"
            />

            <div className="px-3 py-4">
              <p className="font-serif text-xl text-[#173F5F]">
                Your own space online.
              </p>
              <p className="mt-1 text-[10px] text-[#687784]">
                Thoughtfully made. Built around you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 07. FINAL INVITATION */}
      <section className="bg-[#173F5F] px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 md:flex-row md:items-end">

          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E5C47C]">
              Your next step
            </p>

            <h2 className="mt-5 font-serif text-4xl font-medium leading-[1.08] tracking-tight sm:text-6xl">
              Shall we give your work a home of its own?
            </h2>

            <p className="mt-6 max-w-md text-sm leading-7 text-white/70">
              Tell me a little about what you do and the kind of website you
              have in mind.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex min-h-[53px] shrink-0 items-center justify-center gap-4 bg-[#D6A84B] px-7 text-[13px] font-semibold text-[#173F5F] transition hover:bg-[#E8CB8C]"
          >
            Let's talk about your website ↗
          </Link>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}