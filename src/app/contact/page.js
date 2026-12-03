import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

export const metadata = {
  title: "Contact | Salaam Ridwat",
  description:
    "Get in touch with Ridwat about a personal website, professional portfolio or custom website project.",
};

export default function ContactPage() {
  const email = "okunlolaridwanat@gmail.com";

  const subject = encodeURIComponent("Website project enquiry");

  const body = encodeURIComponent(
    "Hi Ridwat,\n\nI'd like to discuss a website project with you.\n\nA little about what I have in mind:\n\n"
  );

  const mailto = `mailto:${email}?subject=${subject}&body=${body}`;

  return (
    <main className="min-h-screen bg-[#F8F7F3] text-[#172B36]">
      <SiteHeader />

      {/* INTRODUCTION */}
      <section className="relative overflow-hidden">
        <div className="absolute right-0 top-0 hidden h-full w-[30%] bg-[#E9ECE8] lg:block" />

        <div className="relative mx-auto max-w-7xl px-5 pb-16 pt-20 sm:px-8 sm:pb-20 sm:pt-28 lg:px-12">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B78C3B]">
            Get in touch
          </p>

          <h1 className="mt-5 max-w-4xl font-serif text-5xl font-medium leading-[1.05] tracking-tight text-[#173F5F] sm:text-7xl">
            Let's talk about what you have in mind.
          </h1>

          <p className="mt-7 max-w-xl text-sm leading-8 text-[#51606E]">
            Have a website idea? I'd love to hear about it. Whether you
            know exactly what you need or are still figuring things out,
            let's start a conversation.
          </p>
        </div>
      </section>

      {/* CONTACT DETAILS */}
      <section className="border-y border-[#DDE2E6] bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 sm:py-20 md:grid-cols-[1.1fr_0.9fr] md:items-center lg:px-12">

          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B78C3B]">
              Start a conversation
            </p>

            <h2 className="mt-5 max-w-lg font-serif text-3xl font-medium leading-tight text-[#173F5F] sm:text-4xl">
              Tell me a little about your project.
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-8 text-[#51606E]">
              Share what you do, what you'd like your website to
              accomplish and any ideas you already have. I'll get
              back to you so we can discuss the next steps.
            </p>

            <a
              href={mailto}
              className="mt-8 inline-flex min-h-[52px] items-center gap-3 bg-[#173F5F] px-7 text-xs font-semibold text-white transition hover:bg-[#0F2D45]"
            >
              Send me an email ↗
            </a>
          </div>

          {/* EMAIL CARD */}
          <div className="border border-[#DDE2E6] bg-[#F8F7F3] p-7 sm:p-9">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8A6A1C]">
              Email
            </p>

            <a
              href={mailto}
              className="mt-4 block break-all font-serif text-xl text-[#173F5F] transition hover:text-[#8A6A1C] sm:text-2xl"
            >
              {email}
            </a>

            <div className="mt-7 border-t border-[#DDE2E6] pt-6">
              <p className="text-xs leading-7 text-[#51606E]">
                When reaching out, it helps to share:
              </p>

              <ul className="mt-4 space-y-3 text-xs text-[#51606E]">
                <li className="flex gap-3">
                  <span className="text-[#B78C3B]">01</span>
                  A little about yourself or your organisation.
                </li>

                <li className="flex gap-3">
                  <span className="text-[#B78C3B]">02</span>
                  What you'd like your website to do.
                </li>

                <li className="flex gap-3">
                  <span className="text-[#B78C3B]">03</span>
                  Any examples or ideas you have in mind.
                </li>
              </ul>
            </div>
          </div>

        </div>
      </section>

      {/* CLOSING */}
      <section className="bg-[#173F5F] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-7xl text-center">

          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E5C47C]">
            Salaam Ridwat
          </p>

          <h2 className="mx-auto mt-5 max-w-2xl font-serif text-4xl leading-tight sm:text-5xl">
            Your work deserves a place of its own.
          </h2>

          <a
            href={mailto}
            className="mt-8 inline-flex min-h-[52px] items-center gap-3 bg-[#D6A84B] px-7 text-xs font-semibold text-[#173F5F] transition hover:bg-[#E8CB8C]"
          >
            Let's get started ↗
          </a>

        </div>
      </section>

      <SiteFooter />
    </main>
  );
}