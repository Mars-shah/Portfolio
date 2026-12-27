import { ArrowDown } from "lucide-react";
import { Socials } from "./contact";
import Landscape from "./landscape";

export default function Hero() {
  return (
    <section className="hero">
      <Landscape />
      <div className="wrap intro">
        <p className="eyebrow">
          <span /> McMaster University
        </p>
        <h1>
          Marut Shah<span>.</span>
        </h1>
        <p className="role">Software &amp; Biomedical Engineering</p>
        <p className="bio">
          I build health tools, write software for high-altitude balloons, and
          make cozy games in my spare time.
        </p>
        <div className="actions">
          <a className="primary" href="#featured">
            View projects <ArrowDown size={17} />
          </a>
          <Socials />
        </div>
      </div>
    </section>
  );
}
