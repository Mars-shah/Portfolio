import Image from "next/image";

export default function Education() {
  return (
    <section className="border-t px-5 md:px-8 py-16 border-neutral-800 md:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm uppercase tracking-[0.2em] text-neutral-400">
          Education
        </p>

        <div className="mt-8 grid gap-6 border-t py-8 border-neutral-800 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="text-sm text-neutral-400">2024 — 2029</p>
            <div className="relative mt-5 h-16 w-24 rounded-lg bg-white [&_img]:p-2">
              <Image
                src="/logos/maclogo.png"
                alt="McMaster University logo"
                fill
                sizes="144px"
                className="object-contain"
              />
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-semibold tracking-tight">
              McMaster University
            </h3>

            <p className="mt-2 text-neutral-400">
              B.Eng.BME — Integrated Software & Biomedical Engineering
            </p>

            <p className="mt-5 max-w-2xl leading-7 text-neutral-400">
              Integrated Biomedical Engineering & Health Sciences with a
              specialization in software engineering.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
