import BackgroundEntry from "./BackgroundEntry";

export default function Education() {
  return (
    <section className="border-t px-5 md:px-8 py-10 border-neutral-800 md:py-14">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm uppercase tracking-[0.2em] text-neutral-400">
          Education
        </p>

        <div className="mt-6">
          <BackgroundEntry
            year="2024 — 2029"
            image="/logos/maclogo.png"
            organization="McMaster University"
            role="B.Eng.BME — Integrated Software & Biomedical Engineering"
            description="Integrated Biomedical Engineering & Health Sciences with a specialization in software engineering."
          />
        </div>
      </div>
    </section>
  );
}
