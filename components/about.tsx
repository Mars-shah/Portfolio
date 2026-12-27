export default function About() {
  return (
    <section id="about" className="px-5 md:px-8 py-10  md:py-16">
      <div className="fade-up delay-2 mx-auto grid max-w-6xl gap-5 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-neutral-400">
            About
          </p>
        </div>

        <div>
          <p className="fade-up delay-4 max-w-2xl text-lg leading-8 text-neutral-400">
            I&apos;m studying software and biomedical engineering at McMaster. I
            like working on both sides of an application, from how data is
            stored to how someone reads it on a phone. Right now, I&apos;m
            bringing BioTrack to mobile and refining the guest experience in
            Pine &amp; Post.
          </p>
        </div>
      </div>
    </section>
  );
}
