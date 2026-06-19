// Shared terminal UI primitives used across every section.

export function Cursor({ className = "" }) {
  return <span className={`cursor ${className}`} aria-hidden="true" />;
}

/**
 * A shell prompt line: visitor@fiona:~/path$ command
 */
export function Prompt({
  user = "visitor",
  host = "fiona",
  path = "~",
  command,
  className = "",
}) {
  return (
    <span className={`font-mono break-words ${className}`}>
      <span className="text-accent text-glow">{user}@{host}</span>
      <span className="text-term-dim">:</span>
      <span className="text-term-cyan">{path}</span>
      <span className="text-term-dim">$</span>
      {command && <span className="text-term-fg"> {command}</span>}
    </span>
  );
}

/**
 * Section header rendered as a typed command plus an optional `# comment`.
 */
export function CommandHeader({ path = "~", command, comment, className = "" }) {
  return (
    <header className={`mb-10 text-sm sm:text-base ${className}`}>
      <Prompt path={path} command={command} />
      {comment && (
        <p className="text-term-dim mt-2 text-xs sm:text-sm pl-0">
          <span className="text-term-line2">#</span> {comment}
        </p>
      )}
    </header>
  );
}

/**
 * macOS-ish terminal window chrome with a titlebar.
 */
export function Window({ title = "bash", children, className = "", bodyClassName = "" }) {
  return (
    <div
      className={`border border-term-line bg-term-surface/80 backdrop-blur-sm rounded-lg overflow-hidden ${className}`}
    >
      <div className="flex items-center gap-2 px-3 py-2 border-b border-term-line bg-term-surface2">
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
          <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
          <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
        </span>
        <span className="ml-2 text-xs text-term-dim font-mono truncate">{title}</span>
      </div>
      <div className={`p-4 sm:p-6 ${bodyClassName}`}>{children}</div>
    </div>
  );
}

/**
 * Dashed ASCII section divider with a label.
 */
export function Divider({ label }) {
  return (
    <div className="max-w-5xl mx-auto px-6 my-2" aria-hidden="true">
      <div className="flex items-center gap-3 select-none">
        <span className="text-term-line2 font-mono text-xs">└─</span>
        {label && (
          <span className="text-term-dim font-mono text-[0.7rem] tracking-widest uppercase">
            {label}
          </span>
        )}
        <span className="flex-1 border-t border-dashed border-term-line" />
        <span className="text-term-line2 font-mono text-xs">─┘</span>
      </div>
    </div>
  );
}

/** A small status/tag chip in monospace. */
export function Tag({ children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 text-xs font-mono text-term-dim border border-term-line rounded bg-term-surface2 ${className}`}
    >
      {children}
    </span>
  );
}
