import Link from "next/link";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

export const metadata = {
  title: "About Ridwat | Salaam Ridwat",
  description:
    "Meet Ridwat, the web developer behind Salaam Ridwat.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#F8F7F3] text-[#172B36]">
      <SiteHeader />

      {/* INTRODUCTION */}
      <section className="relative overflow-hidden">
        <div className="absolute right-0 top-0 hidden h-full w-[30%] bg-[#E9ECE8] lg:block" />

        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-20 sm:px-8 sm:pb-20 sm:pt-28 lg:px-12">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B78C3B]">
            A little about me
          </p>

          <h1 className="mt-5 max-w-4xl font-serif text-5xl font-medium leading-[1.05] tracking-[-0.05em] text-[#173F5F] sm:text-7xl">
            There's a person behind every project.
          </h1>
        </div>
      </section>

      {/* MEET RIDWAT */}
      <section className="relative pb-20 sm:pb-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 md:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-12">

          {/* PORTRAIT */}
          <div className="relative mx-auto w-full max-w-[440px] md:mx-0">
            <div className="absolute -left-4 -top-4 h-24 w-24 border-l-2 border-t-2 border-[#D6A84B] sm:-left-6 sm:-top-6 sm:h-32 sm:w-32" />

            <div className="relative overflow-hidden border border-[#DDE2E6] bg-white p-2 shadow-lg">
              <img
                src="/ridwat.jpg"
                alt="Ridwat, the web developer behind Salaam Ridwat"
                className="aspect-[4/5] w-full object-cover object-center"
              />
            </div>

            <div className="absolute -bottom-5 -right-4 bg-[#173F5F] px-6 py-4 text-white shadow-lg sm:-right-6">
              <p className="font-serif text-xl">Ridwat.</p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-white/65">
                Web designer & developer
              </p>
            </div>
          </div>

          {/* PERSONAL INTRODUCTION */}
          <div className="relative z-10 pt-5 md:pt-0">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B78C3B]">
              Hello, I'm Ridwat
            </p>

            <h2 className="mt-5 font-serif text-4xl font-medium tracking-tight text-[#173F5F] sm:text-5xl">
              I enjoy making ideas come to life on the web.
            </h2>

            <p className="mt-6 text-[14px] leading-8 text-[#51606E]">
              I'm a web developer with a background in full-stack development.
              I enjoy creating websites that are thoughtfully designed,
              useful and easy to navigate.
            </p>

            <p className="mt-4 text-[14px] leading-8 text-[#51606E]">
              Over time, I've come to appreciate how much a well-made website
              can do for someone. It can bring years of experience together,
              give creative work a place to be seen and help people present
              themselves with confidence.
            </p>

            <p className="mt-4 text-[14px] leading-8 text-[#51606E]">
              That's the kind of work I enjoy doing: understanding what
              matters to someone and building a website around it.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 text-[10px] font-medium uppercase tracking-[0.12em] text-[#173F5F]">
              <span className="border border-[#DDE2E6] bg-white px-4 py-2">
                Thoughtful design
              </span>
              <span className="border border-[#DDE2E6] bg-white px-4 py-2">
                Custom development
              </span>
              <span className="border border-[#DDE2E6] bg-white px-4 py-2">
                Easy to navigate
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* WHY I DO THIS */}
      <section className="bg-[#173F5F] py-20 text-white sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-[0.8fr_1.2fr] md:items-center lg:px-12">

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E5C47C]">
              Why I enjoy this work
            </p>

            <h2 className="mt-5 max-w-md font-serif text-4xl leading-tight sm:text-5xl">
              Everyone has something worth sharing.
            </h2>
          </div>

          <div>
            <p className="text-sm leading-8 text-white/75">
              I believe people should have a place online where their
              experience, ideas, achievements and work can come together.
            </p>

            <p className="mt-5 text-sm leading-8 text-white/75">
              A website can give an academic a home for their research,
              an author a place for their books, or a professional a
              better way to introduce themselves and what they do.
            </p>

            <p className="mt-5 text-sm leading-8 text-white/75">
              Being able to build something that helps people present
              themselves and their work is what makes this work
              meaningful to me.
            </p>
          </div>

        </div>
      </section>

      {/* HOW I WORK */}
      <section className="bg-[#F8F7F3] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B78C3B]">
              My approach
            </p>

            <h2 className="mt-5 font-serif text-4xl font-medium leading-tight text-[#173F5F] sm:text-5xl">
              Thoughtful work, from start to finish.
            </h2>
          </div>

          {/* APPROACH CARDS */}
          <div className="mt-12 grid gap-5 md:grid-cols-3">

            <article className="border border-[#DDE2E6] bg-white p-7 shadow-sm sm:p-8">
              <span className="font-serif text-3xl text-[#B78C3B]">
                01
              </span>

              <h3 className="mt-5 font-serif text-2xl text-[#173F5F]">
                Understand
              </h3>

              <p className="mt-3 text-[13px] leading-7 text-[#51606E]">
                I take time to understand you, your work and what you
                want your website to accomplish.
              </p>
            </article>

            <article className="border border-[#DDE2E6] bg-white p-7 shadow-sm sm:p-8">
              <span className="font-serif text-3xl text-[#B78C3B]">
                02
              </span>

              <h3 className="mt-5 font-serif text-2xl text-[#173F5F]">
                Create
              </h3>

              <p className="mt-3 text-[13px] leading-7 text-[#51606E]">
                I bring your content and ideas together in a website
                designed around your needs.
              </p>
            </article>

            <article className="border border-[#DDE2E6] bg-white p-7 shadow-sm sm:p-8">
              <span className="font-serif text-3xl text-[#B78C3B]">
                03
              </span>

              <h3 className="mt-5 font-serif text-2xl text-[#173F5F]">
                Deliver
              </h3>

              <p className="mt-3 text-[13px] leading-7 text-[#51606E]">
                We review the finished website, make the agreed
                refinements and get it ready to launch.
              </p>
            </article>

          </div>
        </div>
      </section>

      {/* CLOSING */}
      <section className="bg-[#E9ECE8] px-5 py-20 sm:px-8 sm:py-24">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-end lg:px-0">

          <div className="max-w-2xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B78C3B]">
              Let's work together
            </p>

            <h2 className="mt-5 font-serif text-4xl leading-tight text-[#173F5F] sm:text-5xl">
              Have something you'd like to bring to life?
            </h2>
          </div>

          <Link
            href="/contact"
            className="inline-flex min-h-[52px] shrink-0 items-center gap-3 bg-[#173F5F] px-6 text-xs font-semibold text-white transition hover:bg-[#0F2D45]"
          >
            Let's talk about it ↗
          </Link>

        </div>
      </section>

      <SiteFooter />
    </main>
  );
}