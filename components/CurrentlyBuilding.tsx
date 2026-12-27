import { Activity, Gamepad2, RadioTower } from "lucide-react";

const updates = [
  {
    name: "BioTrack mobile",
    icon: Activity,
    focus:
      "I’m adapting the dashboard for phones so you can log a reading and see how it compares with the past week.",
  },
  {
    name: "Pine & Post",
    icon: Gamepad2,
    focus:
      "I’m tuning how guests arrive throughout the day and how quickly hotel staff respond when the lobby fills up.",
  },
  {
    name: "CAN-SBX",
    icon: RadioTower,
    focus:
      "I’m working with McMaster Aviation Space Systems on the software that collects sensor readings during a high-altitude balloon flight.",
  },
];

export default function CurrentlyBuilding() {
  return (
    <section
      id="building"
      aria-labelledby="building-title"
      className="wrap border-y border-neutral-800 py-10 md:py-14"
    >
      <h2
        id="building-title"
        className="text-3xl font-semibold tracking-tight md:text-4xl"
      >
        Currently building
      </h2>
      <ul className="mt-7 grid gap-7 md:grid-cols-3 md:gap-9">
        {updates.map(({ name, icon: Icon, focus }) => (
          <li key={name}>
            <h3 className="flex items-center gap-3 text-lg font-semibold tracking-tight">
              <Icon size={21} className="text-[var(--accent)]" aria-hidden />
              {name}
            </h3>
            <p className="mt-2 leading-7 text-neutral-400">{focus}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
