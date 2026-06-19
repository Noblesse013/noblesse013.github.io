import { Mail } from "lucide-react";
import { Github, Linkedin, Twitter } from "./BrandIcons";

const quickLinks = [
  { label: "about", href: "#about" },
  { label: "skills", href: "#skills" },
  { label: "work", href: "#projects" },
  { label: "research", href: "#research" },
  { label: "blog", href: "#blog" },
  { label: "contact", href: "#contact" },
];

const socials = [
  { label: "GitHub", href: "https://github.com/Noblesse013", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/mehreen-mallick-fiona/", icon: Linkedin },
  // TODO: replace with real X/Twitter URL
  { label: "Twitter / X", href: "#", icon: Twitter },
  { label: "Email", href: "mailto:mehreen@example.com", icon: Mail },
];

const go = (e, href) => {
  e.preventDefault();
  document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
};

export default function Footer() {
  return (
    <footer className="border-t border-term-line">
      <div className="max-w-5xl mx-auto px-6 py-12 font-mono">
        {/* Quick nav as cd commands */}
        <div className="flex flex-wrap gap-x-5 gap-y-2 mb-8 text-xs">
          {quickLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              onClick={(e) => go(e, href)}
              className="text-term-dim hover:text-accent transition-colors"
            >
              <span className="text-term-line2">cd </span>~/{label}
            </a>
          ))}
        </div>

        {/* Socials */}
        <div className="flex items-center gap-3 mb-8">
          {socials.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
              aria-label={label}
              className="w-8 h-8 flex items-center justify-center border border-term-line rounded text-term-dim hover:text-accent hover:border-accent-dim transition-colors"
            >
              <Icon className="w-3.5 h-3.5" />
            </a>
          ))}
        </div>

        {/* Status line */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 pt-6 border-t border-term-line text-xs text-term-dim">
          <p>
            <span className="text-accent">●</span> © {new Date().getFullYear()} mehreen mallick fiona
            <span className="text-term-line2"> · built with</span> react + tailwind
          </p>
          <p className="text-term-line2">
            <span className="text-accent">~</span> EOF — press <span className="text-term-fg">^C</span> to exit
          </p>
        </div>
      </div>
    </footer>
  );
}
