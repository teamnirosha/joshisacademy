import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  HelpCircle,
  MapPin,
  MessageCircle,
  ShieldCheck,
  UserCheck,
  Users,
} from "lucide-react";
import varshaImage from "@/assets/varsha-joshi.jpg";
import { courses, site, whatsappUrl } from "@/content/site";

const ADMISSIONS_WHATSAPP = whatsappUrl("917030554317");

const learningBenefits = [
  {
    icon: BookOpen,
    title: "Concept-Focused Learning",
    description:
      "Fundamental Physics, Chemistry and Biology principles taught for deep understanding before memorisation.",
  },
  {
    icon: Users,
    title: "Small Batches",
    description:
      "Focused classroom cohorts designed so every student can participate actively and stay on track.",
  },
  {
    icon: UserCheck,
    title: "Individual Student Attention",
    description:
      "Close academic monitoring helps identify strengths and address learning gaps early in the year.",
  },
  {
    icon: ClipboardCheck,
    title: "Structured Practice",
    description:
      "Regular topic checks, numerical workshops and board-aligned testing built into the academic plan.",
  },
  {
    icon: HelpCircle,
    title: "Doubt-Clearing Sessions",
    description:
      "Dedicated support to resolve student questions thoroughly before moving to the next chapter.",
  },
  {
    icon: MapPin,
    title: "Offline Coaching in Kharadi, Pune",
    description:
      "In-person classroom Science coaching serving students from Kharadi and neighbouring areas of Pune.",
  },
] as const;

export const Route = createFileRoute("/admissions")({
  head: () => ({
    meta: [
      {
        title: "2027–28 Admissions | Science Coaching in Kharadi, Pune | Joshi’s Academy",
      },
      {
        name: "description",
        content:
          "Enquire about 2027–28 admissions at Joshi’s Academy in Kharadi, Pune. CBSE and ICSE Science coaching for Classes 9 and 10 with small batches and individual attention.",
      },
      {
        name: "keywords",
        content:
          "Science coaching admissions 2027-28, Science coaching in Kharadi Pune, CBSE Class 9 Science coaching, CBSE Class 10 Science coaching, ICSE Class 9 Science coaching, ICSE Class 10 Science coaching",
      },
      {
        property: "og:title",
        content: "2027–28 Admissions | Science Coaching in Kharadi, Pune | Joshi’s Academy",
      },
      {
        property: "og:description",
        content:
          "Enquire about 2027–28 admissions at Joshi’s Academy in Kharadi, Pune. CBSE and ICSE Science coaching for Classes 9 and 10 with small batches and individual attention.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://joshisacademy.com/admissions" },
      { property: "og:image", content: "https://joshisacademy.com/brand/logo.png" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://joshisacademy.com/admissions" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "EducationalOrganization",
          name: site.name,
          url: "https://joshisacademy.com",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Kharadi, Pune",
            addressRegion: "Maharashtra",
            postalCode: "411014",
            addressCountry: "IN",
          },
          telephone: site.phone,
          areaServed: site.nearbyLocations,
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            {
              "@type": "ListItem",
              position: 1,
              name: "Home",
              item: "https://joshisacademy.com/",
            },
            {
              "@type": "ListItem",
              position: 2,
              name: "Admissions",
              item: "https://joshisacademy.com/admissions",
            },
          ],
        }),
      },
    ],
  }),
  component: AdmissionsPage,
});

function AdmissionsPage() {
  const scrollToProgrammes = () => {
    const el = document.getElementById("programmes");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {/* 01 - DARK CINEMATIC ADMISSIONS HERO */}
      <section className="relative bg-[#0d0d14] text-ivory overflow-hidden pt-10 sm:pt-12 lg:pt-14 pb-12 sm:pb-16 lg:pb-20 border-b border-ivory/10">
        {/* Ambient Backlight Glows matching homepage */}
        <div className="absolute top-0 right-1/4 w-[460px] h-[460px] bg-[#35208f]/25 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[360px] h-[360px] bg-amber-500/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Admissions Copy & CTAs */}
            <div className="lg:col-span-7 flex flex-col justify-center text-left motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 duration-700">
              {/* Academic Year Pill */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/25 w-fit mb-4">
                <span className="inline-block size-2 rounded-full bg-amber-400 animate-pulse" />
                <span className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.14em] text-amber-300">
                  Academic Year 2027–28
                </span>
              </div>

              <h1 className="font-display text-[clamp(2.1rem,4.8vw,3.4rem)] leading-[1.08] tracking-tight text-white">
                Admissions Open for{" "}
                <span className="italic font-normal text-amber-200/95">Classes IX &amp; X</span>
              </h1>

              <p className="mt-3 font-display text-lg sm:text-xl text-lavender/90">
                Build Strong Concepts. Prepare with Confidence.
              </p>

              <p className="mt-4 max-w-xl text-[15px] sm:text-[16.5px] leading-relaxed text-ivory/80 font-sans">
                Concept-focused Science coaching for CBSE and ICSE students in Kharadi, Pune, with
                small batches, structured practice and individual attention.
              </p>

              {/* CTAs */}
              <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
                <a
                  href={ADMISSIONS_WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 sm:px-8 bg-amber-400 hover:bg-amber-300 text-ink text-[14.5px] sm:text-[15.5px] font-semibold rounded-lg shadow-lg shadow-amber-400/20 active:scale-[0.98] transition-all"
                >
                  <MessageCircle className="size-4.5 shrink-0" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={scrollToProgrammes}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 sm:px-6 bg-white/10 hover:bg-white/15 border border-white/20 text-[14.5px] sm:text-[15.5px] font-medium text-white rounded-lg backdrop-blur-sm transition-all cursor-pointer"
                >
                  <span>Explore Programmes</span>
                  <ArrowDown className="size-4 shrink-0" />
                </button>
              </div>

              {/* Verified Highlights */}
              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 pt-4 border-t border-white/10 text-[12px] sm:text-[13px] text-ivory/75">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="size-4 text-amber-400 shrink-0" />
                  <span>CBSE &amp; ICSE Boards</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="size-4 text-amber-400 shrink-0" />
                  <span>Offline Classroom Coaching</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="size-4 text-amber-400 shrink-0" />
                  <span>Kharadi, Pune</span>
                </div>
              </div>
            </div>

            {/* Right Column: Existing Academy Faculty Image */}
            <div className="lg:col-span-5 relative motion-safe:animate-in motion-safe:fade-in motion-safe:zoom-in-95 duration-700">
              <div className="relative mx-auto max-w-[400px] lg:max-w-[420px]">
                <div className="absolute -inset-1.5 bg-gradient-to-tr from-amber-400/25 via-violet/40 to-amber-300/15 rounded-3xl blur-md opacity-75" />
                <div className="relative rounded-2xl overflow-hidden border border-white/20 shadow-2xl bg-ink">
                  <img
                    src={varshaImage}
                    alt="Varsha Joshi, Science educator at Joshi's Academy in Kharadi, Pune"
                    width={800}
                    height={1000}
                    fetchPriority="high"
                    loading="eager"
                    decoding="async"
                    className="w-full aspect-[4/5] sm:h-[420px] lg:h-[450px] object-cover object-[50%_18%] brightness-[1.04] contrast-[1.02]"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent pointer-events-none" />
                  <div className="absolute bottom-3.5 left-3.5 right-3.5 bg-[#0d0d14]/85 backdrop-blur-md border border-white/15 rounded-xl p-3 text-white flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <p className="text-[14px] font-semibold text-white truncate">Varsha Joshi</p>
                        <ShieldCheck className="size-4 text-amber-400 shrink-0" />
                      </div>
                      <p className="text-[11.5px] text-ivory/80 truncate">
                        Science Coaching • Classes IX &amp; X
                      </p>
                    </div>
                    <span className="text-[10px] font-semibold uppercase tracking-wider bg-amber-400/20 text-amber-300 border border-amber-400/30 px-2 py-0.5 rounded-md shrink-0">
                      Kharadi
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 - SCIENCE PROGRAMMES SECTION */}
      <section
        id="programmes"
        className="scroll-mt-20 bg-ivory py-14 sm:py-20 lg:py-24 border-b border-border/60"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-10 sm:pb-12">
            <div>
              <span className="eyebrow text-violet">Classes &amp; Boards</span>
              <h2 className="mt-2.5 font-display text-3xl sm:text-4xl lg:text-5xl text-ink leading-tight">
                Science Programmes for{" "}
                <span className="italic font-normal text-violet">2027–28</span>
              </h2>
              <p className="mt-3 max-w-2xl text-sm sm:text-base text-muted-foreground leading-relaxed">
                Structured CBSE and ICSE Science coaching covering Physics, Chemistry and Biology
                for Classes IX and X.
              </p>
            </div>
            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-violet hover:underline shrink-0"
            >
              View All Courses <ArrowRight className="size-3.5" />
            </Link>
          </div>

          <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
            {courses.map((course) => (
              <Link
                key={course.slug}
                to="/courses/$slug"
                params={{ slug: course.slug }}
                className="group flex flex-col justify-between rounded-2xl border border-border/80 bg-white p-6 sm:p-8 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-violet/60 hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-violet"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center rounded-md bg-lavender/70 px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-violet">
                      {course.board} • {course.className}
                    </span>
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border/80 text-violet transition-all duration-300 group-hover:border-violet group-hover:bg-violet group-hover:text-ivory">
                      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl sm:text-[28px] text-ink group-hover:text-violet transition-colors">
                    {course.className} {course.board} Science
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {course.description}
                  </p>

                  {/* Subject Pills from existing course data */}
                  <div className="mt-5 pt-4 border-t border-border/70 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {[course.subjects.physics, course.subjects.chemistry, course.subjects.biology].map(
                      (subject) => (
                        <div
                          key={subject.title}
                          className="rounded-lg bg-ivory/90 border border-border/60 px-3 py-2"
                        >
                          <p className="text-[11px] font-semibold uppercase tracking-wider text-ink">
                            {subject.title}
                          </p>
                          <p className="text-[11px] text-muted-foreground mt-0.5">
                            {subject.topics.length} core modules
                          </p>
                        </div>
                      ),
                    )}
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-violet">
                  <span>View Syllabus &amp; Course Details</span>
                  <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 03 - LEARNING APPROACH & BATCH DETAILS */}
      <section className="bg-[#faf8f5] py-14 sm:py-20 lg:py-24 border-b border-border/60">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <span className="eyebrow text-violet">Learning Approach &amp; Batch Details</span>
              <h2 className="mt-2.5 font-display text-3xl sm:text-4xl text-ink leading-tight">
                Focused Science Coaching Built Around{" "}
                <span className="italic font-normal text-violet">Every Student.</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-muted-foreground">
                At Joshi’s Academy, classroom teaching centres on strong conceptual clarity,
                consistent practice and direct mentorship so students feel prepared for school and
                board examinations.
              </p>

              <div className="mt-6 rounded-xl border border-violet/20 bg-lavender/35 p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-violet">
                  Confirmed 2027–28 Admission Info
                </p>
                <p className="mt-2 text-sm leading-relaxed text-ink/85">
                  Classes are conducted offline in Kharadi, Pune for CBSE and ICSE Classes IX &amp;
                  X. Exact batch timings, batch size and commencement schedule for 2027–28 are
                  shared directly during admission enquiry.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
              {learningBenefits.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-border/75 bg-white p-5 sm:p-6 shadow-xs transition-shadow hover:shadow-md"
                  >
                    <div className="flex size-10 items-center justify-center rounded-lg bg-lavender/70 text-violet">
                      <Icon className="size-5" />
                    </div>
                    <h3 className="mt-4 font-display text-xl text-ink">{item.title}</h3>
                    <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 04 - CLOSING ADMISSION ENQUIRY CTA */}
      <section className="relative bg-[#0d0d14] text-ivory py-14 sm:py-20 overflow-hidden">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-[560px] h-[280px] bg-[#35208f]/25 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="rounded-2xl border border-white/15 bg-white/[0.04] backdrop-blur-sm px-6 py-10 sm:px-12 sm:py-14 shadow-2xl">
            <span className="eyebrow text-amber-300">Direct Admissions Desk</span>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
              Start Your 2027–28 Science{" "}
              <span className="italic font-normal text-amber-200/95">Admission Enquiry</span>
            </h2>
            <p className="mt-4 mx-auto max-w-2xl text-sm sm:text-base leading-relaxed text-ivory/80">
              Speak directly with Joshi’s Academy on WhatsApp for batch timings, admission process
              and programme guidance for Class IX or Class X CBSE and ICSE Science.
            </p>
            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <a
                href={ADMISSIONS_WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[50px] px-8 bg-amber-400 hover:bg-amber-300 text-ink text-[15px] font-semibold rounded-lg shadow-lg shadow-amber-400/20 active:scale-[0.98] transition-all"
              >
                <MessageCircle className="size-4.5 shrink-0" />
                <span>Enquire on WhatsApp</span>
              </a>
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[50px] px-6 bg-white/10 hover:bg-white/15 border border-white/20 text-[15px] font-medium text-white rounded-lg transition-all"
              >
                <span>Visit Contact Page</span>
                <ArrowRight className="size-4 shrink-0" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
