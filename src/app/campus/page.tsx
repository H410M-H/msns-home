import { type Metadata } from "next";
import Link from "next/link";
import {
  Sun,
  Cpu,
  ShieldCheck,
  FlaskConical,
  Library,
  Trophy,
  Bus,
  Droplets,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { BreadcrumbSchema } from "~/components/SEOSchema";
import { KineticMarquee } from "~/components/motion/KineticMarquee";
import { TiltCard } from "~/components/motion/TiltCard";

export const metadata: Metadata = {
  title: "Campus Facilities & Infrastructure | Solar, STEM & Transport",
  description:
    "Tour M. S. Naz High School campus facilities: uninterrupted solar power, high-tech AI computer labs, modern science laboratories, and reliable bus transport.",
  alternates: {
    canonical: "https://www.msns.edu.pk/campus",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Campus Facilities & Infrastructure | Solar, STEM & Transport",
    description:
      "Tour M. S. Naz High School campus facilities: uninterrupted solar power, high-tech AI computer labs, modern science laboratories, and reliable bus transport.",
    url: "https://www.msns.edu.pk/campus",
    siteName: "M. S. Naz High School®",
    type: "website",
    images: [
      {
        url: "/api/images/logos/Official_LOGO_grn_ic9ldd.png",
        width: 1200,
        height: 630,
        alt: "M.S. Naz High School® Campus Facilities",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Campus Facilities & Infrastructure | Solar, STEM & Transport",
    description:
      "Tour M. S. Naz High School campus facilities: uninterrupted solar power, high-tech AI computer labs, modern science laboratories, and reliable bus transport.",
    images: ["/api/images/logos/Official_LOGO_grn_ic9ldd.png"],
  },
};

const facilities = [
  {
    icon: FlaskConical,
    title: "Advanced Science Labs",
    subtitle: "Physics, Chemistry & Biology",
    description:
      "Fully equipped with modern apparatus, chemicals, microscopes, and safety measures. Our students conduct syllabus-mandated board practicals and STEM experiments under seasoned demonstrators.",
    points: [
      "Dedicated workstations for physics mechanics & optics",
      "Proper ventilation and chemical safety storage",
      "High-power biological microscopes & specimen sets",
      "Hands-on practice aligned with BISE Gujranwala practical exams",
    ],
  },
  {
    icon: Cpu,
    title: "AI & Computer Science Lab",
    subtitle: "High-Performance Workstations & 15 TB Cloud",
    description:
      "Equipped with quad-core workstations, high-speed fiber internet, and a dedicated 15 TB institutional cloud for student assignments, digital portfolios, and AI coursework.",
    points: [
      "Individual workstation access for every student",
      "Safe, filtered broadband internet connectivity",
      "15 TB secure central cloud for school resources",
      "Software suites for coding, graphics, and office tools",
    ],
  },
  {
    icon: Sun,
    title: "Solar-Powered Eco-Campus",
    subtitle: "100% Uninterrupted Learning",
    description:
      "With an extensive solar energy setup, classrooms, computer labs, and water filtration units remain fully operational without disruption during national grid load shedding.",
    points: [
      "Clean, sustainable green energy footprint",
      "Zero classroom interruptions during power outages",
      "Continuous airflow, fan ventilation, and digital board power",
      "Eco-awareness integrated into student environmental projects",
    ],
  },
  {
    icon: Library,
    title: "Comprehensive Library & Media",
    subtitle: "Cultivating Curiosity & Research",
    description:
      "A rich repository of Oxford reference texts, Urdu literature, Islamic scholarship, science journals, and digital e-resources to build independent reading habits from an early age.",
    points: [
      "Extensive collection of Oxford graded readers",
      "Curated research material for Matric board examinations",
      "Quiet individual study pods and group research tables",
      "Weekly dedicated library periods for all primary and middle grades",
    ],
  },
  {
    icon: ShieldCheck,
    title: "Campus Safety & 24/7 Security",
    subtitle: "Complete Peace of Mind for Parents",
    description:
      "Strategically situated along G.T. Road opposite the Model Police Station, our campus features comprehensive physical security, boundary walls, and active surveillance.",
    points: [
      "CCTV camera coverage across all corridors and gates",
      "Controlled entry and exit points with trained security guards",
      "Direct proximity to local emergency services",
      "Disaster preparedness, fire extinguishers, and emergency drills",
    ],
  },
  {
    icon: Bus,
    title: "Safe Transport & Commute",
    subtitle: "Dedicated Vans & Routes",
    description:
      "Carefully monitored transport routes covering Ghakhar Mandi, Wazirabad, Rahwali, and neighboring rural feeder areas, operated by vetted, experienced drivers.",
    points: [
      "Fixed pickup and drop-off timings",
      "Trained conductors ensuring orderly boarding",
      "Covering major routes across Wazirabad tehsil",
      "Direct communication channel between parents and transport desk",
    ],
  },
  {
    icon: Droplets,
    title: "Hygiene & Filtered Water",
    subtitle: "Health-First Learning Atmosphere",
    description:
      "Multi-stage RO filtered drinking water stations, sanitized restrooms, and daily janitorial maintenance ensure student well-being throughout the academic day.",
    points: [
      "Regular testing of water quality and filtration filters",
      "Hygienic cafeteria providing nutritious refreshments",
      "First aid room with immediate medical supplies",
      "Emphasis on personal hygiene in morning assemblies",
    ],
  },
  {
    icon: Trophy,
    title: "Sports & Assembly Ground",
    subtitle: "Physical Fitness & Leadership",
    description:
      "Spacious assembly ground for daily morning parades, physical drills, speech presentations, cricket tournaments, badminton, and annual sports days.",
    points: [
      "Daily public speaking practice at the assembly dais",
      "Annual Inter-House Sports Championship trophies",
      "Badminton, table tennis, and athletics competitions",
      "Promoting teamwork, sportsmanship, and physical health",
    ],
  },
];

const stats = [
  { value: "100%", label: "Solar Backup" },
  { value: "15 TB", label: "Cloud LMS" },
  { value: "34+", label: "Towns Served" },
  { value: "2004", label: "Since" },
];

const photos = [
  "gallery/Landing/DSC_6082_ogohxu.jpg",
  "gallery/Landing/IMG_3095_y27vai.jpg",
  "gallery/Landing/DSC_5049_ojzbjj.jpg",
  "gallery/Landing/IMG_3033_fdu53k.jpg",
];

export default function CampusPage() {
  const breadcrumbs = [
    { name: "Home", url: "https://www.msns.edu.pk" },
    { name: "Campus Life", url: "https://www.msns.edu.pk/campus" },
  ];
  return (
    <>
      <BreadcrumbSchema items={breadcrumbs} />
      <main className="min-h-screen overflow-x-clip bg-linear-to-b from-emerald-950 via-emerald-900 to-slate-50 pt-24">
        {/* Hero */}
        <section className="container mx-auto max-w-6xl px-4 pt-10 pb-14 text-center md:px-6">
          <span className="mb-5 inline-flex items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/10 px-4 py-1.5 text-xs font-bold tracking-widest text-amber-300 uppercase">
            <Sparkles className="h-3.5 w-3.5" /> World-Class Infrastructure
          </span>
          <h1 className="mx-auto mb-5 max-w-3xl text-4xl font-black tracking-tight text-white md:text-6xl">
            A Campus Built for{" "}
            <span className="bg-linear-to-r from-amber-300 via-yellow-200 to-emerald-300 bg-clip-text text-transparent">
              Discovery &amp; Safety
            </span>
          </h1>
          <p className="mx-auto mb-10 max-w-2xl leading-relaxed text-emerald-100/80 md:text-lg">
            Solar-powered classrooms, AI computing, science laboratories and
            a ground full of morning assembly energy — tour the facilities
            that empower MSNS students every day.
          </p>
          <div className="mx-auto mb-12 grid max-w-3xl grid-cols-2 gap-3 md:grid-cols-4">
            {stats.map((st) => (
              <div key={st.label} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-5 backdrop-blur">
                <div className="text-3xl font-black text-amber-300">{st.value}</div>
                <div className="mt-1 text-xs font-semibold tracking-widest text-emerald-100/70 uppercase">{st.label}</div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {photos.map((key, i) => (
              <div key={key} className={`overflow-hidden rounded-3xl border-2 border-amber-300/30 shadow-2xl ${i % 2 ? "md:translate-y-6" : ""}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/api/images/${key}`} alt="M. S. Naz High School campus life" loading={i ? "lazy" : "eager"} className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-110" />
              </div>
            ))}
          </div>
        </section>
        <KineticMarquee />
        {/* Facilities */}
        <section className="container mx-auto max-w-6xl px-4 py-16 md:px-6">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-black tracking-tight text-slate-900 md:text-4xl">
              Eight Pillars of <span className="text-emerald-700">Campus Life</span>
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-slate-600">Hover a card — every facility is designed around one promise: Pursuit of Excellence.</p>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {facilities.map((fac, i) => (
              <TiltCard key={fac.title} max={5} className="h-full">
                <article className="relative h-full overflow-hidden rounded-3xl border border-emerald-900/10 bg-white p-8 shadow-sm">
                  <span aria-hidden className="pointer-events-none absolute -top-4 right-4 text-7xl font-black text-emerald-600/10 select-none">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-emerald-600 to-emerald-800 text-amber-300 shadow-lg">
                    <fac.icon className="h-7 w-7" />
                  </div>
                  <span className="text-xs font-bold tracking-widest text-amber-600 uppercase">{fac.subtitle}</span>
                  <h3 className="mt-1 mb-3 text-2xl font-bold text-slate-900">{fac.title}</h3>
                  <p className="mb-6 text-sm leading-relaxed text-slate-600">{fac.description}</p>
                  <ul className="space-y-2.5">
                    {fac.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </TiltCard>
            ))}
          </div>
          {/* Location CTA */}
          <div className="mt-16 flex flex-col items-center justify-between gap-8 overflow-hidden rounded-[2rem] bg-linear-to-br from-emerald-950 via-emerald-900 to-slate-900 p-8 text-white shadow-2xl md:flex-row md:p-12">
            <div className="max-w-xl">
              <span className="mb-2 block text-xs font-bold tracking-widest text-amber-300 uppercase">Prime Location</span>
              <h2 className="mb-3 text-3xl font-black">Easily Accessible on G.T. Road, Ghakhar</h2>
              <p className="mb-6 text-sm leading-relaxed text-emerald-100/80 md:text-base">
                Directly opposite Model Police Station, Ghakhar Mandi (52200) —
                effortless transit from Wazirabad and Gujranwala, with transport
                covering 34 surrounding towns and villages.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/admission" className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-black text-emerald-950 shadow-md transition hover:bg-amber-300">
                  Apply for Admission <ArrowRight className="h-4 w-4" />
                </Link>
                <a href="https://maps.google.com/?q=32.2818,74.1481" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/20">
                  Open in Google Maps
                </a>
              </div>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/api/images/logos/Official_LOGO_grn_ic9ldd.png" alt="M. S. Naz High School crest" loading="lazy" className="w-36 shrink-0 rounded-3xl bg-white/95 p-3 shadow-2xl md:w-44" />
          </div>
        </section>
      </main>
    </>
  );
}
