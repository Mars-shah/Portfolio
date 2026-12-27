import BackgroundEntry from "./BackgroundEntry";

const experiences = [
  {
    year: "2027 — PRESENT",
    image: "/logos/maclogo.png",
    organization: "McMaster University Computing and Software Department",
    role: "Research Assistant II",
    description:
      "Collaborating with MIRA on software development and accessibility under the supervision of Dr. Mosser.",
  },
  {
    year: "2026 — PRESENT",
    image: "/logos/cansbx.png",
    organization: "McMaster Aviation Space Systems",
    role: "CAN-SBX Embedded Software & Science",
    description:
      "Contributing to embedded software architecture, sensor integration, and scientific development for a high-altitude balloon payload.",
  },
  {
    year: "2023 — PRESENT",
    image: "/logos/restaurant.png",
    organization: "Local Restaurant",
    role: "Marketing & Website Design",
    description:
      "Working across website design, digital marketing, content strategy, and online growth.",
  },
  {
    year: "2022 — 2024",
    image: "/logos/health-leadership.svg",
    organization: "HOSA",
    role: "Chapter President",
    description:
      "Promoted HOSA at my high school, managed student registration, and led workshops to prepare members for the annual SLC competition.",
  },
  {
    year: "2019 — 2024",
    image: "/logos/aircadets.png",
    organization: "Royal Canadian Air Cadets",
    role: "Warrant Officer Second Class",
    description:
      "Led operations and parade sequences for a squadron of 100+ cadets alongside other senior officers, instructed participants in aviation principles and survival skills.",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="fade-up delay-4 border-t px-5 md:px-8 py-10 border-neutral-800 md:py-14"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-sm uppercase tracking-[0.2em] text-neutral-400">
          Experience
        </p>

        <div className="mt-6">
          {experiences.map((experience) => (
            <BackgroundEntry key={experience.organization} {...experience} />
          ))}
        </div>
      </div>
    </section>
  );
}
