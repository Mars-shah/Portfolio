const skills = [
  "React",
  "Next.js",
  "TypeScript",
  "Python",
  "FastAPI",
  "PostgreSQL",
  "Java",
  "Git",
  "MATLAB",
  "SimBiology",
  "HTML/CSS",
  "C/C++",
];

export default function Skills() {
  return (
    <section className="px-5 md:px-8 py-10  md:py-16">
      <div className="fade-up delay-4 mx-auto max-w-6xl">
        <div className="grid gap-5 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-neutral-400">
              Technologies
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3">
            {skills.map((skill) => (
              <p
                key={skill}
                className="border-b pb-3 text-base border-neutral-800"
              >
                {skill}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
