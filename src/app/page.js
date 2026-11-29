
"use client";

import React, { useEffect, useState } from "react";

// ROLES
const roles = [
  {
    number: "01",
    title: "Data Entry & Product Data",
    description:
      "Accurate, fast, well-organised data in Excel, Sheets and product databases.",
    tags: ["Excel", "Google Sheets", "Data Cleaning"],
  },
  {
    number: "02",
    title: "Research & Lead Generation",
    description:
      "Finding the right companies and contacts, and qualifying them for outreach.",
    tags: ["Prospecting", "Web Research", "Lead Lists"],
  },
  {
    number: "03",
    title: "Web Development",
    description:
      "3+ years building websites and apps, so I can also automate and fix what slows a team down.",
    tags: ["Next.js", "React", "Node.js", "PostgreSQL"],
  },
];

// FEATURED PROJECTS
const projects = [
   {
    category: "Data & Reporting",
    title: "Order Tracking Spreadsheet",
      result: "A 120-order tracker built in Google Sheets, with order dates, colour-coded status dropdowns and automatically calculated totals. Practice dataset with fictional customers and orders.",
      image: "/Data2.png",
      
    },
  {
    category: "Lead Research",
    title: "Business Lead Research & Prospect List",
    result:
      "Business and contact information researched, verified, and organised into a structured prospect list.",
    image: "/sampleimage2.jpg",
  },
  {
    category: "Web Development",
    title: "Muslim Group Of Schools Website",
    result:
      "A school website designed to present information and services through a clear online presence.",
    image: "/sample6.png",
  },
];

// MORE PROJECTS
// Add only genuine additional projects and their screenshots here.
const projectCollections = {
  "Data & Reporting": [
      {
    category: "Data & Reporting",
   title: "Weekly Payroll Spreadsheet",
      description: "A payroll sheet for 20+ employees covering five weeks. It tracks hours worked, overtime hours, pay, overtime bonus and total pay each week.",
      image: "/data4.png",
  },
    {
      title: "Order Tracking Spreadsheet",
      description: "A 120-order tracker built in Google Sheets, with order dates, colour-coded status dropdowns and automatically calculated totals. Practice dataset with fictional customers and orders.",
      image: "/Data2.png",
    },
    {
      title: "Employee Test Results Tracker",
      description: "A grade book for four employee assessments (safety, company philosophy, financial skills and a drug test). Scores are converted to percentages, shown with icon-set colour coding, and results below the pass mark are highlighted.",
      image: "/data5.png",
    },
  ],

  "Lead Research": [
    {
      title: "Business Lead Research & Prospect List",
      description: "Researching businesses and organising prospect information.",
      image: "/sampleimage2.jpg",
    },
  ],

  "Web Development": [
    {
      title: "Muslim Group Of Schools Website",
      description: "A school website designed to present information and services.",
      image: "/sample6.png",
    },
    {
      title: "Ife Journal of Politics Website",
      description: "A website for the politics journal of the Department of Political Science, OAU. Built with Next.js, Prisma and PostgreSQL. It has article publishing, an editorial board page, author guidelines and an administrative system",
      image: "/websample1.png",
    },
    {
      title: "Oyekan Foundation Website",
      description: "A website for the Oyekan Foundation, showcasing their mission and activities.",
      image: "/websample.png",
    },
  ],
};

// REMOTE SETUP
const setup = [
  {
    label: "Computer",
    value: "A dedicated computer setup for remote work and productivity.",
  },
  {
    label: "Internet",
    value: "Internet connection tested for remote work and online tasks.",
  },
  {
    label: "Backup",
    value: "Backup internet and power options for work continuity.",
  },
];

// DESIGN
const wrap = "mx-auto w-full max-w-6xl px-5 sm:px-6";

const eyebrow =
  "text-xs font-semibold uppercase tracking-[0.18em] text-[#8B6B2E]";

const heading =
  "mt-2 font-serif text-3xl font-medium tracking-tight text-[#0B1F3A] sm:text-4xl";

const card =
  "rounded-md border border-[#DDE2E6] bg-white p-6 sm:p-7";

const muted = "text-[#51606E]";

const buttonNavy =
  "inline-flex items-center justify-center rounded bg-[#0B1F3A] px-6 py-3 font-semibold text-white transition hover:bg-[#14283A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D5B36A]";

const buttonGold =
  "inline-flex items-center justify-center rounded bg-[#D5B36A] px-6 py-3 font-semibold text-[#0B1F3A] transition hover:bg-[#E5CA8E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function Home() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // CLOSE MODALS WITH ESCAPE KEY
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedImage(null);
        setSelectedCategory(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // PREVENT BACKGROUND SCROLL WHEN A MODAL IS OPEN
  useEffect(() => {
    const modalOpen = selectedImage || selectedCategory;

    document.body.style.overflow = modalOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedImage, selectedCategory]);

  const openImage = (image, title) => {
    setSelectedCategory(null);
    setSelectedImage({ image, title });
  };

  const closeModals = () => {
    setSelectedImage(null);
    setSelectedCategory(null);
  };

  const navigation = [
    ["What I Do", "#expertise"],
    ["Work", "#work"],
    ["Setup", "#setup"],
  ];

  return (
    <main
      id="top"
      className="min-h-screen bg-[#FAFAF8] font-sans text-[16px] leading-relaxed text-[#14283A]"
    >
      {/* NAVIGATION */}
      <nav className="sticky top-0 z-40 border-b border-white/10 bg-[#0B1F3A]/95 backdrop-blur-md">
        <div className={`${wrap} flex h-[68px] items-center justify-between`}>
          <a
            href="#top"
            className="font-serif text-2xl font-semibold tracking-tight text-white"
          >
            SR<span className="text-[#D5B36A]">.</span>
          </a>

          <div className="hidden items-center gap-8 text-sm md:flex">
            {navigation.map(([label, href]) => (
              <a
                key={href}
                href={href}
                className="text-white/75 transition hover:text-[#D5B36A]"
              >
                {label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden rounded bg-[#D5B36A] px-5 py-2.5 text-sm font-semibold text-[#0B1F3A] transition hover:bg-[#E5CA8E] sm:inline-flex"
            >
              Contact ↗
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              className="flex h-10 w-10 items-center justify-center rounded border border-white/20 text-white md:hidden"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 bg-[#0B1F3A] px-5 py-4 md:hidden">
            {navigation.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block border-b border-white/10 py-3 text-sm text-white/80 last:border-0 hover:text-[#D5B36A]"
              >
                {label}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-3 inline-flex rounded bg-[#D5B36A] px-5 py-2.5 text-sm font-semibold text-[#0B1F3A]"
            >
              Contact ↗
            </a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section className="border-b border-[#DDE2E6] bg-[#0B1F3A]">
        <div
          className={`${wrap} grid items-center gap-12 py-16 lg:grid-cols-[1.3fr_0.9fr] lg:gap-16 lg:py-24`}
        >
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-1.5 text-sm text-emerald-100">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400"></span>
              </span>
              Available for remote work ·
            </div>

            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-[#D5B36A]">
              Salaam Ridwat
            </p>

            <h1 className="mt-3 max-w-3xl font-serif text-4xl font-medium leading-[1.12] tracking-tight text-[#FAFAF8] sm:text-5xl lg:text-[3.5rem]">
              Accurate data and research,{" "}
              <span className="text-[#D5B36A]">
                from someone who can also build.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-white/70 sm:text-lg">
              Remote data, research and lead generation support, backed by 3+
              years as a web developer. I catch errors, automate repetitive
              tasks and deliver on time.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#work" className={buttonGold}>
                See my work ↗
              </a>

              <a
                href="/Salaam Ridwat Cv.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded border border-white/40 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
              >
                View CV ↗
              </a>
            </div>
          </div>

          {/* WHY HIRE ME */}
         {/* WHY HIRE ME */}
<div className="rounded-md border border-[#DDE2E6] border-t-4 border-t-[#D5B36A] bg-white p-7 sm:p-8">
  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B6B2E]">
    Why hire me
  </span>

  <h2 className="mt-3 font-serif text-2xl font-medium leading-snug text-[#0B1F3A]">
    I take the digital stress off your plate.
  </h2>

  <div className="mt-5">
    {[
      ["01", "Less checking", "I double-check my work, so you don't have to."],
      ["02", "Less busywork", "I handle the repetitive tasks, using spreadsheets and small tools I build."],
      ["03", "Less worry", "Stable internet, backup power and clear updates. You always know where things stand."],
    ].map(([number, title, description]) => (
      <div
        key={number}
        className="flex gap-4 border-t border-[#DDE2E6] py-4 first:border-t-0"
      >
        <span className="font-serif text-lg text-[#8B6B2E]">{number}</span>
        <div>
          <h3 className="font-serif text-xl font-medium text-[#0B1F3A]">{title}</h3>
          <p className="text-sm text-[#51606E]">{description}</p>
        </div>
      </div>
    ))}
  </div>
</div>
        </div>
      </section>

      {/* WHAT I DO */}
      <section
        id="expertise"
        className="scroll-mt-20 border-b border-[#DDE2E6] py-16 sm:py-20"
      >
        <div className={wrap}>
          <p className={eyebrow}>What I do</p>
          <h2 className={heading}>Roles I can fill</h2>

          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {roles.map((role) => (
              <article
                key={role.number}
                className={`${card} flex flex-col border-t-4 border-t-[#D5B36A] transition duration-200 hover:-translate-y-1 hover:shadow-md`}
              >
                <span className="font-serif text-lg text-[#8B6B2E]">
                  {role.number}
                </span>

                <h3 className="mt-2 font-serif text-xl font-medium text-[#0B1F3A] sm:text-2xl">
                  {role.title}
                </h3>

                <p className={`${muted} mt-3 text-sm leading-6`}>
                  {role.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {role.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#DDE2E6] bg-[#FAFAF8] px-3 py-1 text-xs text-[#0B1F3A]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section
        id="work"
        className="scroll-mt-20 border-b border-[#DDE2E6] py-16 sm:py-20"
      >
        <div className={wrap}>
          <p className={eyebrow}>Portfolio</p>
          <h2 className={heading}>Selected work</h2>

          <p className="mt-3 max-w-2xl text-sm text-[#51606E] sm:text-base">
            A selection of my work across data management, research, lead
            generation and web development.
          </p>

          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="overflow-hidden rounded-md border border-[#DDE2E6] bg-white transition duration-200 hover:-translate-y-1 hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => openImage(project.image, project.title)}
                  className="group relative block h-52 w-full overflow-hidden border-b border-[#DDE2E6] bg-[#FAFAF8] text-left"
                  aria-label={`View full image of ${project.title}`}
                >
                  <img
                    src={project.image}
                    alt={`${project.category} project sample`}
                    className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                  />

                  <span className="absolute inset-0 flex items-center justify-center bg-[#0B1F3A]/0 text-sm font-semibold text-white opacity-0 transition group-hover:bg-[#0B1F3A]/50 group-hover:opacity-100">
                    View full image ↗
                  </span>
                </button>

                <div className="p-6">
                  <span className={eyebrow}>{project.category}</span>

                  <h3 className="mt-2 font-serif text-xl font-medium leading-snug text-[#0B1F3A]">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-[#14283A]">
                    <strong className="font-semibold">What I did:</strong>{" "}
                    {project.result}
                  </p>

                  <button
                    type="button"
                    onClick={() => setSelectedCategory(project.category)}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] underline decoration-[#D5B36A] decoration-2 underline-offset-4 transition hover:text-[#8B6B2E]"
                  >
                    See more projects ↗
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* REMOTE SETUP */}
      <section
        id="setup"
        className="scroll-mt-20 border-b border-[#DDE2E6] py-16 sm:py-20"
      >
        <div className={wrap}>
          <p className={eyebrow}>Reliability</p>
          <h2 className={heading}>My remote setup</h2>

          <div className="mt-9 grid gap-5 md:grid-cols-3">
            {setup.map((item) => (
              <article key={item.label} className={card}>
                <h3 className="font-serif text-xl font-medium text-[#0B1F3A]">
                  {item.label}
                </h3>
                <p className={`${muted} mt-2 text-sm leading-6`}>
                  {item.value}
                </p>
              </article>
            ))}
          </div>

          {/* COMPUTER AND INTERNET SCREENSHOTS */}
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <article className="overflow-hidden rounded-md border border-[#DDE2E6] bg-white">
              <div className="border-b border-[#DDE2E6] p-5">
                <h3 className="font-serif text-xl font-medium text-[#0B1F3A]">
                  Computer specifications
                </h3>
                <p className="mt-1 text-sm text-[#51606E]">
                  My workstation and computer specifications.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  openImage("/sample3.png", "Computer specifications")
                }
                className="group relative block w-full bg-[#FAFAF8] p-3"
                aria-label="View computer specifications"
              >
                <img
                  src="/sample3.png"
                  alt="Computer specifications"
                  className="h-auto max-h-[360px] w-full rounded object-contain"
                />

                <span className="absolute inset-0 flex items-center justify-center bg-[#0B1F3A]/0 text-sm font-semibold text-white opacity-0 transition group-hover:bg-[#0B1F3A]/50 group-hover:opacity-100">
                  View full image ↗
                </span>
              </button>
            </article>

            <article className="overflow-hidden rounded-md border border-[#DDE2E6] bg-white">
              <div className="border-b border-[#DDE2E6] p-5">
                <h3 className="font-serif text-xl font-medium text-[#0B1F3A]">
                  Internet connection
                </h3>
                <p className="mt-1 text-sm text-[#51606E]">
                  My internet speed test results.
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  openImage("/sample4.png", "Internet speed test")
                }
                className="group relative block w-full bg-[#FAFAF8] p-3"
                aria-label="View internet speed test"
              >
                <img
                  src="/sample4.png"
                  alt="Internet speed test results"
                  className="h-auto max-h-[360px] w-full rounded object-contain"
                />

                <span className="absolute inset-0 flex items-center justify-center bg-[#0B1F3A]/0 text-sm font-semibold text-white opacity-0 transition group-hover:bg-[#0B1F3A]/50 group-hover:opacity-100">
                  View full image ↗
                </span>
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="scroll-mt-20 bg-[#0B1F3A] py-20 text-[#FAFAF8] sm:py-24"
      >
        <div className={`${wrap} text-center`}>
          <h2 className="mx-auto max-w-2xl font-serif text-3xl font-medium tracking-tight sm:text-5xl">
            Let’s talk.{" "}
            <span className="text-[#D5B36A]">
              I reply within 24 hours.
            </span>
          </h2>

          <a
            href="mailto:okunlolaridwanat@gmail.com?subject=Remote%20role"
            className={`${buttonGold} mt-8`}
          >
            Email me ↗
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#0B1F3A] py-7 text-sm text-white/70">
        <div
          className={`${wrap} flex flex-col items-center justify-between gap-3 sm:flex-row`}
        >
          <a
            href="#top"
            className="font-serif text-lg font-semibold text-white"
          >
            SR<span className="text-[#D5B36A]">.</span>
          </a>

          <p>© 2026 Salaam Ridwat</p>

          <a
            href="#top"
            className="transition hover:text-[#D5B36A]"
          >
            Back to top ↑
          </a>
        </div>
      </footer>

      {/* FULL IMAGE MODAL */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0B1F3A]/95 p-4 sm:p-8"
          onClick={closeModals}
          role="dialog"
          aria-modal="true"
          aria-label={selectedImage.title}
        >
          <div
            className="flex max-h-[95vh] w-full max-w-6xl flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex w-full items-center justify-between gap-4 text-white">
              <h3 className="font-serif text-base sm:text-xl">
                {selectedImage.title}
              </h3>

              <button
                type="button"
                onClick={closeModals}
                className="shrink-0 rounded border border-white/30 px-4 py-2 text-sm transition hover:bg-white/10"
              >
                ✕ Close
              </button>
            </div>

            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="max-h-[82vh] max-w-full rounded bg-white object-contain"
            />
          </div>
        </div>
      )}

      {/* SEE MORE PROJECTS MODAL */}
      {selectedCategory && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto bg-[#0B1F3A]/90 p-4 sm:p-8"
          onClick={closeModals}
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedCategory} projects`}
        >
          <div
            className="relative my-auto w-full max-w-5xl rounded-md bg-[#FAFAF8] p-5 sm:p-9"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-7 flex items-start justify-between gap-4">
              <div>
                <p className={eyebrow}>More of my work</p>
                <h2 className="mt-2 font-serif text-2xl font-medium text-[#0B1F3A] sm:text-3xl">
                  {selectedCategory}
                </h2>
                <p className="mt-2 text-sm text-[#51606E]">
                  Explore examples from this category.
                </p>
              </div>

              <button
                type="button"
                onClick={closeModals}
                className="shrink-0 rounded border border-[#DDE2E6] px-4 py-2 text-sm font-semibold text-[#0B1F3A] transition hover:bg-white"
              >
                ✕ Close
              </button>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {(projectCollections[selectedCategory] || []).map(
                (project, index) => (
                  <article
                    key={`${project.title}-${index}`}
                    className="overflow-hidden rounded-md border border-[#DDE2E6] bg-white"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        openImage(project.image, project.title)
                      }
                      className="group relative block h-48 w-full overflow-hidden bg-[#FAFAF8]"
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                      />

                      <span className="absolute inset-0 flex items-center justify-center bg-[#0B1F3A]/0 text-sm font-semibold text-white opacity-0 transition group-hover:bg-[#0B1F3A]/50 group-hover:opacity-100">
                        View full image ↗
                      </span>
                    </button>

                    <div className="p-5">
                      <h3 className="font-serif text-lg font-medium text-[#0B1F3A]">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-sm text-[#51606E]">
                        {project.description}
                      </p>

                      <button
                        type="button"
                        onClick={() =>
                          openImage(project.image, project.title)
                        }
                        className="mt-4 text-sm font-semibold text-[#0B1F3A] underline decoration-[#D5B36A] underline-offset-4 hover:text-[#8B6B2E]"
                      >
                        View project ↗
                      </button>
                    </div>
                  </article>
                )
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
