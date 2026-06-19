import { useState } from "react";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { Github, Linkedin, Twitter } from "./BrandIcons";
import { CommandHeader, Cursor } from "./TermUI";

const socials = [
  { label: "email", href: "mailto:mehreen@example.com", icon: Mail, cmd: "mail mehreen@example.com" },
  { label: "github", href: "https://github.com/Noblesse013", icon: Github, cmd: "open github.com/Noblesse013" },
  { label: "linkedin", href: "https://www.linkedin.com/in/mehreen-mallick-fiona/", icon: Linkedin, cmd: "open in/mehreen-mallick-fiona" },
  // TODO: replace with real X/Twitter URL
  { label: "twitter", href: "#", icon: Twitter, cmd: "open @handle (soon)" },
];

// One terminal-styled field: `label > [input]`
function Field({ id, label, type = "text", value, onChange, textarea }) {
  const Comp = textarea ? "textarea" : "input";
  return (
    <label htmlFor={id} className="block font-mono text-sm">
      <span className="text-accent">{label}</span>
      <span className="text-term-dim"> &gt; </span>
      <Comp
        id={id}
        name={id}
        type={textarea ? undefined : type}
        rows={textarea ? 4 : undefined}
        value={value}
        onChange={onChange}
        required
        autoComplete={id === "email" ? "email" : id === "name" ? "name" : "off"}
        className="mt-2 w-full bg-term-bg border border-term-line rounded px-3 py-2 text-term-fg caret-accent placeholder:text-term-line2 focus:outline-none focus:border-accent focus:shadow-glow transition resize-none"
        placeholder={textarea ? "type your message..." : `enter ${label}...`}
      />
    </label>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState("");

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setErr("error: all fields required (exit 1)");
      return;
    }
    setErr("");
    // Wire to Formspree / EmailJS for production.
    setSent(true);
  };

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="max-w-3xl mx-auto px-6">
        <CommandHeader command="./contact.sh --interactive" comment="open to roles, research & interesting freelance work" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.4 }}
          className="border border-term-line rounded-lg bg-term-surface/70 overflow-hidden"
        >
          <div className="px-4 py-2 border-b border-term-line bg-term-surface2 font-mono text-xs text-term-dim">
            contact.sh — interactive prompt
          </div>

          <div className="p-5 sm:p-7">
            {sent ? (
              <div className="font-mono text-sm space-y-2">
                <p className="text-term-dim">$ ./contact.sh --send</p>
                <p className="text-accent text-glow">[ OK ] message queued for delivery</p>
                <p className="text-term-dim">[ OK ] thanks, {form.name || "friend"} — I reply within a day or two.</p>
                <button
                  onClick={() => { setSent(false); setForm({ name: "", email: "", message: "" }); }}
                  className="mt-3 link-accent"
                >
                  $ ./contact.sh --again
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-5">
                <p className="font-mono text-xs text-term-dim">
                  # fill the fields, then run send. <Cursor />
                </p>
                <Field id="name" label="name" value={form.name} onChange={onChange} />
                <Field id="email" label="email" type="email" value={form.email} onChange={onChange} />
                <Field id="message" label="message" value={form.message} onChange={onChange} textarea />

                {err && (
                  <p role="alert" className="font-mono text-sm text-term-red">
                    {err}
                  </p>
                )}

                <button
                  type="submit"
                  className="group inline-flex items-center gap-2 px-5 py-2.5 border border-accent-dim rounded text-accent hover:bg-accent-soft hover:shadow-glow transition-all font-mono text-sm"
                >
                  <span className="text-term-dim group-hover:text-accent">$</span>
                  ./send --now →
                </button>
              </form>
            )}

            {/* Socials */}
            <div className="mt-7 pt-5 border-t border-term-line">
              <p className="font-mono text-xs text-term-dim mb-3"># or reach me directly</p>
              <ul className="grid sm:grid-cols-2 gap-2">
                {socials.map(({ label, href, icon: Icon, cmd }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target={href.startsWith("mailto") ? undefined : "_blank"}
                      rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                      aria-label={label}
                      className="group flex items-center gap-2 px-3 py-2 border border-term-line rounded font-mono text-xs text-term-dim hover:border-accent-dim hover:text-accent transition-colors"
                    >
                      <Icon className="w-3.5 h-3.5 shrink-0" />
                      <span className="text-term-line2 group-hover:text-accent">$</span>
                      <span className="truncate">{cmd}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
