import Image from "next/image";

type Entry = {
  year: string;
  image: string;
  organization: string;
  role: string;
  description: string;
};

export default function BackgroundEntry({
  year,
  image,
  organization,
  role,
  description,
}: Entry) {
  return (
    <article className="grid grid-cols-[auto_1fr] items-start gap-x-4 gap-y-3 border-t border-neutral-800 py-6 md:grid-cols-[auto_1fr_auto] md:gap-x-6 md:py-8">
      {/* The logo files have about 25% whitespace on each side. */}
      <div className="relative size-12 overflow-hidden rounded-xl bg-white md:size-16">
        <Image
          src={image}
          alt=""
          fill
          sizes="96px"
          className="scale-[1.4] object-contain"
        />
      </div>
      <div className="col-start-2 row-start-1">
        <h3 className="text-lg font-semibold leading-snug tracking-tight md:text-2xl">
          {organization}
        </h3>
        <p className="mt-1 text-sm text-[var(--accent)] md:text-base">{role}</p>
      </div>
      <p className="col-start-2 text-xs uppercase tracking-wide text-neutral-400 md:col-start-3 md:row-start-1 md:pt-2 md:text-sm">
        {year}
      </p>
      <p className="col-span-full max-w-2xl leading-7 text-neutral-400 md:col-span-1 md:col-start-2">
        {description}
      </p>
    </article>
  );
}
