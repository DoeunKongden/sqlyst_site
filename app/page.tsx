"use client";

import Image from "next/image";
import { FormEvent, useEffect, useState } from "react";
import SQLystLogo from "../public/logo-sqlyst.jpg";
import Kongden from "../public/My Profile.jpg";
import Seavlang from "../public/seavlang.jpg";
import Menglim from "../public/menglim.jpg";

export default function Home() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 200);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDemoSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    // Placeholder: integrate with backend / email service later
    alert("Thank you! We’ve received your request for a demo.");
  };

  return (
    <main className="relative min-h-screen overflow-hidden text-zinc-900">
      {/* Background icons */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute -left-16 top-24 h-40 w-40 animate-[float_12s_ease-in-out_infinite] opacity-10 md:h-56 md:w-56">
          <Image
            src="/globe.svg"
            alt=""
            fill
            className="object-contain"
            priority
          />
        </div>
        <div className="absolute -right-10 top-72 h-32 w-32 animate-[float_14s_ease-in-out_infinite_reverse] opacity-[0.08] md:right-16 md:h-44 md:w-44">
          <Image src="/window.svg" alt="" fill className="object-contain" />
        </div>
        <div className="absolute -bottom-10 left-1/2 h-40 w-40 -translate-x-1/2 animate-[float_16s_ease-in-out_infinite] opacity-[0.06] md:h-52 md:w-52">
          <Image src="/file.svg" alt="" fill className="object-contain" />
        </div>
        <div className="absolute -left-12 top-1/2 h-32 w-32 -translate-y-1/2 animate-[float_18s_ease-in-out_infinite_reverse] opacity-[0.08] md:h-44 md:w-44">
          <Image
            src="/bar-chart.svg"
            alt=""
            fill
            className="object-contain"
          />
        </div>
        <div className="absolute right-0 top-1/3 h-40 w-40 -translate-y-1/2 animate-[float_20s_ease-in-out_infinite] opacity-10 md:h-56 md:w-56">
          <Image
            src="/database.svg"
            alt=""
            fill
            className="object-contain"
          />
        </div>
        <div className="absolute bottom-0 right-1/4 h-32 w-32 animate-[float_22s_ease-in-out_infinite_reverse] opacity-[0.07] md:h-44 md:w-44">
          <Image
            src="/line-chart.svg"
            alt=""
            fill
            className="object-contain"
          />
        </div>

        {/* Floating glow orbs */}
        <div className="absolute left-10 top-52 h-40 w-40 rounded-full bg-sky-400/20 blur-3xl animate-[float_18s_ease-in-out_infinite]" />
        <div className="absolute right-8 bottom-40 h-44 w-44 rounded-full bg-emerald-400/20 blur-3xl animate-[float_22s_ease-in-out_infinite_reverse]" />
        <div className="absolute -left-12 bottom-10 h-52 w-52 rounded-full bg-indigo-400/15 blur-3xl animate-[float_26s_ease-in-out_infinite]" />
      </div>
      <div className="relative mx-auto flex max-w-5xl flex-col gap-20 px-6 py-16 md:px-10 md:py-20">
        {/* Hero Section */}
        <section className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          <div className="space-y-6 md:max-w-xl">
            <div className="flex items-center gap-4">
              <div className="relative h-[2
              00px] w-[200px] overflow-hidden rounded-xl bg-sky-50 ring-1 ring-sky-200 md:h-16 md:w-16">
                <Image
                  src={SQLystLogo}
                  alt="SQLyst logo"
                  fill
                  className="object-contain p-2"
                />
              </div>
              <p className="inline-flex items-center rounded-full border border-zinc-200 bg-white px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.25em] text-zinc-500">
                Data. SQL. Real Impact.
              </p>
            </div>
            <div className="space-y-4">
              <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
                SQLyst
              </h1>
              <p className="text-lg text-zinc-600 md:text-xl">
                A focused team of 7 data enthusiasts, guided by 3 experienced
                mentors, exploring SQL, analytics, and real-world data
                solutions under the Korea Software HRD Center.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 text-sm text-zinc-600">
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1 text-emerald-900">
                7 members (3 female, 4 male)
              </span>
              <span className="rounded-full border border-sky-200 bg-sky-50 px-4 py-1 text-sky-900">
                3 mentors
              </span>
              <span className="rounded-full border border-zinc-200 bg-white px-4 py-1 text-zinc-700">
                SQL • Data Design • Collaboration
              </span>
            </div>
            <div className="flex flex-wrap gap-3 pt-2 text-sm">
              <a
                href="#about"
                className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-5 py-2 text-xs font-semibold tracking-wide text-white shadow-sm transition hover:bg-zinc-800 hover:shadow-md md:text-sm"
              >
                Meet the Team
              </a>
              <a
                href="#mentors"
                className="inline-flex items-center justify-center rounded-full border border-zinc-300 bg-white px-5 py-2 text-xs font-semibold tracking-wide text-zinc-800 shadow-sm transition hover:border-zinc-900 hover:text-zinc-900 hover:shadow-md md:text-sm"
              >
                Meet the Mentors
              </a>
            </div>
          </div>

          <div className="mt-4 flex flex-1 justify-center md:mt-0">
            <div className="relative h-52 w-52 overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.12)] transition-transform duration-300 hover:-translate-y-1.5 md:h-64 md:w-64">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_0_0,#22c55e_0,transparent_55%),radial-gradient(circle_at_100%_100%,#38bdf8_0,transparent_55%)] opacity-40" />
              <div className="relative flex h-full w-full flex-col items-center justify-center gap-2 text-center">
                <div className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
                  Team
                </div>
                <div className="text-2xl font-semibold">SQLyst</div>
                <p className="max-w-[11rem] text-xs text-zinc-500">
                  Learning together, building better data stories.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section className="space-y-6">
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-xl font-semibold tracking-tight text-zinc-900 md:text-2xl">
              What SQLyst Can Do
            </h2>
            <p className="mx-auto max-w-2xl text-sm text-zinc-600 md:text-base">
              SQLyst is more than a team introduction page — it is a project
              that focuses on secure access, powerful analytics, and
              natural-language-to-SQL querying to help users understand their
              sales and purchases.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {/* Authentication & Accounts */}
            <div className="relative overflow-hidden rounded-3xl border border-zinc-100/70 bg-gradient-to-br from-sky-50/90 via-white to-purple-50/90 p-5 shadow-sm ring-1 ring-white/80 backdrop-blur-sm transition hover:-translate-y-1 hover:shadow-lg hover:ring-sky-100 md:p-6">
              <div className="absolute inset-0 opacity-60 blur-2xl">
                <div className="absolute -left-10 top-0 h-24 w-24 rounded-full bg-sky-200/40" />
                <div className="absolute -right-6 bottom-0 h-20 w-20 rounded-full bg-indigo-200/40" />
              </div>
              <div className="relative flex items-start gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/90 text-sky-600 shadow-[0_10px_30px_rgba(15,23,42,0.08)] ring-1 ring-white">
                  <Image
                    src="/window.svg"
                    alt="Authentication icon"
                    width={24}
                    height={24}
                    className="object-contain"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-zinc-900">
                    Authentication & Accounts
                  </h3>
                  <p className="text-xs text-zinc-600 md:text-[0.8rem]">
                    Admin and user authentication with secure login, recovery
                    email, OTP verification, and user account management
                    (create, update, deactivate, reactivate).
                  </p>
                </div>
              </div>
            </div>

            {/* Profiles */}
            <div className="relative overflow-hidden rounded-3xl border border-zinc-100/70 bg-gradient-to-br from-emerald-50/90 via-white to-sky-50/90 p-5 shadow-sm ring-1 ring-white/80 backdrop-blur-sm transition hover:-translate-y-1 hover:shadow-lg hover:ring-emerald-100 md:p-6">
              <div className="absolute inset-0 opacity-60 blur-2xl">
                <div className="absolute -left-8 bottom-0 h-20 w-20 rounded-full bg-emerald-200/40" />
                <div className="absolute -right-10 top-0 h-24 w-24 rounded-full bg-sky-200/40" />
              </div>
              <div className="relative flex items-start gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/90 text-emerald-600 shadow-[0_10px_30px_rgba(15,23,42,0.08)] ring-1 ring-white">
                  <Image
                    src="/file.svg"
                    alt="Profile icon"
                    width={24}
                    height={24}
                    className="object-contain"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-zinc-900">
                    Profiles
                  </h3>
                  <p className="text-xs text-zinc-600 md:text-[0.8rem]">
                    Each admin and user can view and edit their own profile
                    information, including name, image, gender, and password.
                  </p>
                </div>
              </div>
            </div>

            {/* Dashboard & KPIs */}
            <div className="relative overflow-hidden rounded-3xl border border-zinc-100/70 bg-gradient-to-br from-indigo-50/90 via-white to-sky-50/90 p-5 shadow-sm ring-1 ring-white/80 backdrop-blur-sm transition hover:-translate-y-1 hover:shadow-lg hover:ring-sky-100 md:p-6">
              <div className="absolute inset-0 opacity-60 blur-2xl">
                <div className="absolute -left-10 top-0 h-24 w-24 rounded-full bg-indigo-200/40" />
                <div className="absolute -right-8 bottom-0 h-20 w-20 rounded-full bg-sky-200/40" />
              </div>
              <div className="relative flex items-start gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/90 text-sky-600 shadow-[0_10px_30px_rgba(15,23,42,0.08)] ring-1 ring-white">
                  <Image
                    src="/bar-chart.svg"
                    alt="Dashboard icon"
                    width={24}
                    height={24}
                    className="object-contain"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-zinc-900">
                    Dashboard & KPIs
                  </h3>
                  <p className="text-xs text-zinc-600 md:text-[0.8rem]">
                    Interactive dashboard with KPI cards, trend visualizations,
                    and top-entity tables for sales, purchases, profit/loss, and
                    customer performance.
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Report Generation */}
            <div className="relative overflow-hidden rounded-3xl border border-zinc-100/70 bg-gradient-to-br from-amber-50/90 via-white to-rose-50/90 p-5 shadow-sm ring-1 ring-white/80 backdrop-blur-sm transition hover:-translate-y-1 hover:shadow-lg hover:ring-amber-100 md:p-6">
              <div className="absolute inset-0 opacity-60 blur-2xl">
                <div className="absolute -left-8 top-0 h-24 w-24 rounded-full bg-amber-200/40" />
                <div className="absolute -right-10 bottom-0 h-20 w-20 rounded-full bg-rose-200/40" />
              </div>
              <div className="relative flex items-start gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/90 text-amber-600 shadow-[0_10px_30px_rgba(15,23,42,0.08)] ring-1 ring-white">
                  <Image
                    src="/file.svg"
                    alt="Report icon"
                    width={24}
                    height={24}
                    className="object-contain"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-zinc-900">
                    Quick Report Generation
                  </h3>
                  <p className="text-xs text-zinc-600 md:text-[0.8rem]">
                    Generate, customize, and export reports (PDF, shareable
                    links) with multiple charts and tables summarizing sales,
                    purchases, profit, and key entities.
                  </p>
                </div>
              </div>
            </div>

            {/* Visual Container */}
            <div className="relative overflow-hidden rounded-3xl border border-zinc-100/70 bg-gradient-to-br from-violet-50/90 via-white to-sky-50/90 p-5 shadow-sm ring-1 ring-white/80 backdrop-blur-sm transition hover:-translate-y-1 hover:shadow-lg hover:ring-violet-100 md:p-6">
              <div className="absolute inset-0 opacity-60 blur-2xl">
                <div className="absolute -left-8 bottom-0 h-20 w-20 rounded-full bg-violet-200/40" />
                <div className="absolute -right-10 top-0 h-24 w-24 rounded-full bg-sky-200/40" />
              </div>
              <div className="relative flex items-start gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/90 text-violet-600 shadow-[0_10px_30px_rgba(15,23,42,0.08)] ring-1 ring-white">
                  <Image
                    src="/database.svg"
                    alt="Visual container icon"
                    width={24}
                    height={24}
                    className="object-contain"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-zinc-900">
                    Visual Container
                  </h3>
                  <p className="text-xs text-zinc-600 md:text-[0.8rem]">
                    A reusable library of visualizations that can be dragged and
                    dropped into custom reports, including charts from the
                    dashboard and NL→SQL queries.
                  </p>
                </div>
              </div>
            </div>

            {/* NL to SQL & Forecasting */}
            <div className="relative overflow-hidden rounded-3xl border border-zinc-100/70 bg-gradient-to-br from-emerald-50/90 via-white to-indigo-50/90 p-5 shadow-sm ring-1 ring-white/80 backdrop-blur-sm transition hover:-translate-y-1 hover:shadow-lg hover:ring-emerald-100 md:p-6">
              <div className="absolute inset-0 opacity-60 blur-2xl">
                <div className="absolute -left-8 top-0 h-24 w-24 rounded-full bg-emerald-200/40" />
                <div className="absolute -right-10 bottom-0 h-20 w-20 rounded-full bg-indigo-200/40" />
              </div>
              <div className="relative flex items-start gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/90 text-indigo-600 shadow-[0_10px_30px_rgba(15,23,42,0.08)] ring-1 ring-white">
                  <Image
                    src="/line-chart.svg"
                    alt="NL to SQL icon"
                    width={24}
                    height={24}
                    className="object-contain"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold text-zinc-900">
                    NL→SQL & Forecasting
                  </h3>
                  <p className="text-xs text-zinc-600 md:text-[0.8rem]">
                    Ask questions in natural language (Korean or English) and
                    get answers as charts or tables, plus sales and purchase
                    forecasting with clear insights and explainability.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Team Overview */}
        <section id="about" className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-xl font-semibold tracking-tight text-zinc-900 md:text-2xl">
              Who we are
            </h2>
            <p className="max-w-2xl text-sm text-zinc-600 md:text-base">
              SQLyst is a small but committed team that believes in learning by
              doing. We experiment with SQL, databases, and analytics projects
              to sharpen our skills and create practical value. Our members come
              from different backgrounds but share the same curiosity about data
              and problem solving.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-emerald-100 hover:shadow-md">
              <p className="text-sm font-medium text-zinc-500">Team Size</p>
              <p className="mt-2 text-3xl font-semibold">7</p>
              <p className="mt-1 text-sm text-zinc-500">3 female • 4 male</p>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-sky-100 hover:shadow-md">
              <p className="text-sm font-medium text-zinc-500">Mentors</p>
              <p className="mt-2 text-3xl font-semibold">3</p>
              <p className="mt-1 text-sm text-zinc-500">
                Guiding us with industry and technical experience
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-zinc-100 hover:shadow-md">
              <p className="text-sm font-medium text-zinc-500">Focus Areas</p>
              <ul className="mt-2 space-y-1 text-sm text-zinc-600">
                <li>• SQL & relational databases</li>
                <li>• Data modeling & querying</li>
                <li>• Team collaboration & projects</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Mentors & Next Steps */}
        <section
          id="mentors"
          className="space-y-8 border-t border-zinc-200 pt-10"
        >
          <div className="space-y-2">
            <h2 className="text-xl font-semibold tracking-tight text-zinc-900 md:text-2xl">
              Mentorship & Learning
            </h2>
            <p className="max-w-2xl text-sm text-zinc-600 md:text-base">
              Our 3 mentors support SQLyst with feedback, code reviews, and
              guidance on real-world practices. With their help, we focus on
              writing clean SQL, understanding data trade-offs, and presenting
              insights clearly.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {/* Mentor: Doeun Kongden */}
            <article className="group relative flex aspect-[3/4] flex-col overflow-hidden rounded-3xl bg-black shadow-xl ring-1 ring-zinc-800/80 transition hover:-translate-y-1 hover:shadow-2xl hover:ring-zinc-100/60">
              <Image
                src={Kongden}
                alt="Mr. Doeun Kongden"
                fill
                priority
                className="object-cover transition duration-500 group-hover:scale-[1.03] group-hover:brightness-110"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

              <div className="pointer-events-none absolute left-4 top-4">
                <span className="inline-flex items-center rounded-full bg-white/90 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-zinc-900 shadow-sm">
                  Available
                </span>
              </div>

              <div className="pointer-events-none absolute inset-x-5 bottom-5 space-y-1 text-left text-white">
                <p className="text-sm font-semibold md:text-base">
                  Mr. Doeun Kongden
                </p>
                <p className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-zinc-300">
                  Lead Mentor
                </p>
                <p className="mt-1 max-w-xs text-[0.7rem] text-zinc-200 md:text-xs">
                  Overall leader of the mentors, handling negotiation and
                  reporting SQLyst&apos;s project progress to higher-ups while
                  keeping everyone aligned.
                </p>
              </div>
            </article>

            {/* Mentor: Vey Seavlang */}
            <article className="group relative flex aspect-[3/4] flex-col overflow-hidden rounded-3xl bg-black shadow-xl ring-1 ring-zinc-800/80 transition hover:-translate-y-1 hover:shadow-2xl hover:ring-zinc-100/60">
              <Image
                src={Seavlang}
                alt="Ms. Vey Seavlang"
                fill
                className="object-cover transition duration-500 group-hover:scale-[1.03] group-hover:brightness-110"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

              <div className="pointer-events-none absolute left-4 top-4">
                <span className="inline-flex items-center rounded-full bg-white/90 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-zinc-900 shadow-sm">
                  Available
                </span>
              </div>

              <div className="pointer-events-none absolute inset-x-5 bottom-5 space-y-1 text-left text-white">
                <p className="text-sm font-semibold md:text-base">
                  Ms. Vey Seavlang
                </p>
                <p className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-sky-100">
                  Mentor • UX / UI & Frontend
                </p>
                <p className="mt-1 max-w-xs text-[0.7rem] text-sky-50 md:text-xs">
                  Leads the UX/UI direction and frontend development, and takes
                  care of documentation like research papers and technical
                  reports.
                </p>
              </div>
            </article>

            {/* Mentor: Chea Menglim */}
            <article className="group relative flex aspect-[3/4] flex-col overflow-hidden rounded-3xl bg-black shadow-xl ring-1 ring-zinc-800/80 transition hover:-translate-y-1 hover:shadow-2xl hover:ring-zinc-100/60">
              <Image
                src={Menglim}
                alt="Mr. Chea Menglim"
                fill
                className="object-cover transition duration-500 group-hover:scale-[1.03] group-hover:brightness-110"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

              <div className="pointer-events-none absolute left-4 top-4">
                <span className="inline-flex items-center rounded-full bg-white/90 px-3 py-1 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-zinc-900 shadow-sm">
                  Available
                </span>
              </div>

              <div className="pointer-events-none absolute inset-x-5 bottom-5 space-y-1 text-left text-white">
                <p className="text-sm font-semibold md:text-base">
                  Mr. Chea Menglim
                </p>
                <p className="text-[0.7rem] font-medium uppercase tracking-[0.2em] text-emerald-100">
                  Mentor • System Design
                </p>
                <p className="mt-1 max-w-xs text-[0.7rem] text-emerald-50 md:text-xs">
                  Supports both frontend and backend and helps design the
                  project structure, including ERDs, workflows, and use cases.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* Team Members */}
        <section id="team" className="space-y-6">
          <div className="space-y-2">
            <h2 className="text-xl font-semibold tracking-tight text-zinc-900 md:text-2xl">
              Team Members
            </h2>
            <p className="max-w-2xl text-sm text-zinc-600 md:text-base">
              SQLyst is made up of 7 students who learn, experiment, and build
              together. Each member brings their own strengths and perspective
              to the team.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:border-emerald-100 hover:shadow-lg">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-base font-semibold text-emerald-700">
                  TK
                </div>
                <div>
                  <p className="text-base font-semibold text-zinc-900">
                    Mr. Theam Kimhout
                  </p>
                  <p className="text-xs text-zinc-500">SQLyst Member</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:border-emerald-100 hover:shadow-lg">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-base font-semibold text-emerald-700">
                  LF
                </div>
                <div>
                  <p className="text-base font-semibold text-zinc-900">
                    Mr. Ly Fanau
                  </p>
                  <p className="text-xs text-zinc-500">SQLyst Member</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:border-emerald-100 hover:shadow-lg">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-base font-semibold text-emerald-700">
                  MS
                </div>
                <div>
                  <p className="text-base font-semibold text-zinc-900">
                    Mr. Mey Soytry
                  </p>
                  <p className="text-xs text-zinc-500">SQLyst Member</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:border-emerald-100 hover:shadow-lg">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-base font-semibold text-emerald-700">
                  MS
                </div>
                <div>
                  <p className="text-base font-semibold text-zinc-900">
                    Mr. Meng Sothearith
                  </p>
                  <p className="text-xs text-zinc-500">SQLyst Member</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:border-emerald-100 hover:shadow-lg">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-base font-semibold text-emerald-700">
                  DS
                </div>
                <div>
                  <p className="text-base font-semibold text-zinc-900">
                    Ms. Deap Sokreaksmey
                  </p>
                  <p className="text-xs text-zinc-500">SQLyst Member</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-md transition hover:-translate-y-1 hover:border-emerald-100 hover:shadow-lg">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-base font-semibold text-emerald-700">
                  CT
                </div>
                <div>
                  <p className="text-base font-semibold text-zinc-900">
                    Ms. Chan Theara
                  </p>
                  <p className="text-xs text-zinc-500">SQLyst Member</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-md">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-base font-semibold text-emerald-700">
                  KK
                </div>
                <div>
                  <p className="text-base font-semibold text-zinc-900">
                    Ms. Kuo Kimheng
                  </p>
                  <p className="text-xs text-zinc-500">SQLyst Member</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact / Demo Request */}
        <section
          id="contact"
          className="space-y-8 border-t border-zinc-200 pt-10"
        >
          <div className="space-y-2 text-center md:text-left">
            <h2 className="text-xl font-semibold tracking-tight text-zinc-900 md:text-2xl">
              Request a Live Demo
            </h2>
            <p className=" text-sm text-zinc-600 md:text-base">
              Share a few details about you and your data needs, and the SQLyst
              mentors will reach out to schedule a short walkthrough of the
              dashboard, NL→SQL, and reporting features.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-[minmax(0,1.1fr)]">
            <form
              onSubmit={handleDemoSubmit}
              className="relative space-y-4 overflow-hidden rounded-3xl border border-zinc-100/80 bg-white/80 p-6 shadow-sm ring-1 ring-white/70 backdrop-blur-sm md:p-7"
            >
              <div className="pointer-events-none absolute inset-0 opacity-70 blur-3xl">
                <div className="absolute -left-16 top-0 h-40 w-40 rounded-full bg-sky-200/50" />
                <div className="absolute -right-10 bottom-0 h-44 w-44 rounded-full bg-emerald-200/50" />
              </div>

              <div className="relative grid gap-4 md:grid-cols-2">
                <div className="space-y-1">
                  <label
                    htmlFor="name"
                    className="text-xs font-medium text-zinc-700"
                  >
                    Full name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="w-full rounded-xl border border-zinc-200 bg-white/80 px-3 py-2 text-sm text-zinc-900 shadow-sm outline-none ring-0 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-200"
                  />
                </div>
                <div className="space-y-1">
                  <label
                    htmlFor="email"
                    className="text-xs font-medium text-zinc-700"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full rounded-xl border border-zinc-200 bg-white/80 px-3 py-2 text-sm text-zinc-900 shadow-sm outline-none ring-0 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-200"
                  />
                </div>
              </div>

              <div className="relative grid gap-4 md:grid-cols-2">
                <div className="space-y-1">
                  <label
                    htmlFor="company"
                    className="text-xs font-medium text-zinc-700"
                  >
                    Team / company
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    placeholder="e.g. Coffee POS Ops Team"
                    className="w-full rounded-xl border border-zinc-200 bg-white/80 px-3 py-2 text-sm text-zinc-900 shadow-sm outline-none ring-0 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-200"
                  />
                </div>
                <div className="space-y-1">
                  <label
                    htmlFor="role"
                    className="text-xs font-medium text-zinc-700"
                  >
                    Your role
                  </label>
                  <input
                    id="role"
                    name="role"
                    type="text"
                    placeholder="e.g. Data mentor, student, manager"
                    className="w-full rounded-xl border border-zinc-200 bg-white/80 px-3 py-2 text-sm text-zinc-900 shadow-sm outline-none ring-0 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-200"
                  />
                </div>
              </div>

              <div className="relative space-y-1">
                <label
                  htmlFor="focus"
                  className="text-xs font-medium text-zinc-700"
                >
                  What would you like to focus on in the demo?
                </label>
                <textarea
                  id="focus"
                  name="focus"
                  rows={3}
                  placeholder="Tell us about your sales / purchase data, dashboards you&apos;re interested in, or questions you want SQLyst to answer."
                  className="w-full rounded-xl border border-zinc-200 bg-white/80 px-3 py-2 text-sm text-zinc-900 shadow-sm outline-none ring-0 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-200"
                />
              </div>

              <div className="relative space-y-1">
                <label
                  htmlFor="time"
                  className="text-xs font-medium text-zinc-700"
                >
                  Preferred time (KST)
                </label>
                <input
                  id="time"
                  name="time"
                  type="text"
                  placeholder="e.g. weekday evenings, weekends"
                  className="w-full rounded-xl border border-zinc-200 bg-white/80 px-3 py-2 text-sm text-zinc-900 shadow-sm outline-none ring-0 transition focus:border-sky-400 focus:ring-2 focus:ring-sky-200"
                />
              </div>

              <div className="relative flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-5 py-2 text-xs font-semibold tracking-wide text-white shadow-sm transition hover:bg-zinc-800 hover:shadow-md md:text-sm"
                >
                  Send demo request
                </button>
                <p className="max-w-xs text-[0.7rem] text-zinc-500 md:text-xs">
                  We&apos;ll use your information only to follow up about a
                  potential demo. No spam.
                </p>
              </div>
            </form>
          </div>
        </section>
      </div>

      {showScrollTop && (
        <button
          type="button"
          onClick={handleScrollToTop}
          aria-label="Scroll to top"
          className="fixed bottom-6 right-6 z-30 flex items-center justify-center gap-2 rounded-full bg-zinc-900 px-3 py-2 text-white shadow-lg transition hover:bg-zinc-800 hover:shadow-xl md:px-4 md:py-2.5 cursor-pointer"
        >
          <span className="hidden text-xs font-medium uppercase tracking-[0.16em] text-zinc-200 md:inline">
            Scroll to top
          </span>
          <span className="text-lg leading-none">↑</span>
        </button>
      )}
    </main>
  );
}
