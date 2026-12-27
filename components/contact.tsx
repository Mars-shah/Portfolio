import { Mail, ArrowUpRight } from "lucide-react";
const email = "shahmarut01@gmail.com";
export function Socials() {
  return (
    <div className="socials">
      <a href="https://github.com/Mars-shah" aria-label="GitHub" title="GitHub">
        <svg viewBox="0 0 24 24" aria-hidden>
          <path d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.11.79-.25.79-.56v-2.17c-3.23.7-3.91-1.36-3.91-1.36-.53-1.34-1.29-1.69-1.29-1.69-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.04 1.78 2.72 1.27 3.38.97.1-.75.4-1.27.74-1.56-2.58-.29-5.29-1.29-5.29-5.73 0-1.27.45-2.3 1.2-3.11-.12-.29-.52-1.47.11-3.07 0 0 .98-.31 3.19 1.19a11.1 11.1 0 0 1 5.81 0c2.22-1.5 3.19-1.19 3.19-1.19.64 1.6.24 2.78.12 3.07.74.81 1.19 1.84 1.19 3.11 0 4.46-2.72 5.43-5.31 5.72.42.36.79 1.07.79 2.16v3.17c0 .31.21.68.8.56A11.6 11.6 0 0 0 12 .7Z" />
        </svg>
      </a>
      <a
        href="https://www.linkedin.com/in/marut-shah"
        title="LinkedIn"
        aria-label="LinkedIn"
      >
        <svg viewBox="0 0 24 24" aria-hidden>
          <path
            fillRule="evenodd"
            d="M3 1h18q2 0 2 2v18q0 2-2 2H3q-2 0-2-2V3q0-2 2-2ZM5 9v10h3V9Zm1.5-5a1.8 1.8 0 1 0 0 3.6 1.8 1.8 0 1 0 0-3.6ZM10 9v10h3v-5.5c0-2.6 3.5-3 3.5 0V19h3v-6.3c0-4.6-4.6-4.9-6.5-2.4V9Z"
          />
        </svg>
      </a>
      <a href={"mailto:" + email} aria-label="Email Marut" title="Email">
        <Mail size={22} />
      </a>
    </div>
  );
}
export default function Contact() {
  return (
    <section id="contact">
      <div className="wrap">
        <h2>Let’s connect.</h2>
        <a
          className="inline-flex items-center gap-2 py-4"
          href={"mailto:" + email}
        >
          {email}
          <ArrowUpRight size={18} />
        </a>
        <Socials />
      </div>
    </section>
  );
}
