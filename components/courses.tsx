const courses = [
  "Data Structures and Algorithms",
  "OOP Programming",
  "Discrete Mathematics I & II",
  "Calculus I, II, & III",
  "Computer Architecture",
  "Anatomy and Physiology",
];

export default function Courses() {
  return (
    <section className="px-5 md:px-8 py-10  md:py-16">
      <div className="fade-up delay-4 mx-auto max-w-6xl">
        <div className="grid gap-5 md:grid-cols-[1fr_2fr]">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-neutral-400">
              Courses
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3">
            {courses.map((course) => (
              <p
                key={course}
                className="border-b pb-3 text-base border-neutral-800"
              >
                {course}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
