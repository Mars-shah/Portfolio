import Image from "next/image";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { projects } from "./projects";

export function ProjectGrid({ items }: { items: typeof projects }) {
  return (
    <div className="cards">
      {items.map((p) => (
        <article key={p.title}>
          <a
            className="preview"
            href={p.live}
            aria-label={"Open " + p.title}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              src={p.image}
              alt={p.title + " preview"}
              fill
              sizes="(max-width: 740px) 95vw, (max-width: 1250px) 46vw, 560px"
            />
          </a>
          <div className="details">
            <h3>{p.title}</h3>
            <p>{p.description}</p>
            <ul>
              {p.stack.split(" / ").map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
            <div className="resources">
              <a href={p.live} target="_blank" rel="noopener noreferrer">
                {p.title === "Pine & Post" ? "Play game" : "Live site"}{" "}
                <ArrowUpRight size={16} />
              </a>
              {p.caseStudy && (
                <a href={p.caseStudy}>
                  Case study <ArrowRight size={16} />
                </a>
              )}
              {p.github && (
                <a href={p.github}>
                  GitHub <ArrowUpRight size={16} />
                </a>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
export default function FeaturedProject() {
  return (
    <section id="featured" className="wrap work">
      <div className="heading">
        <h2>Featured projects</h2>
        <a href="/projects">
          All projects <ArrowRight size={17} />
        </a>
      </div>
      <ProjectGrid
        items={projects.filter((p) =>
          ["Pine & Post", "BioTrack"].includes(p.title),
        )}
      />
    </section>
  );
}
