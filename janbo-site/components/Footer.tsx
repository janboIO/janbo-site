import Link from "next/link";

export default function Footer() {
  return (
    <footer
      className="relative py-12 border-t"
      style={{
        borderColor: "var(--nav-border)",
        zIndex: 1,
      }}
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-6 h-6">
            <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              <polygon
                points="14,2 26,9 26,21 14,28 2,21 2,9"
                stroke="#00F5D4"
                strokeWidth="1.5"
                fill="none"
                opacity="0.7"
              />
              <circle cx="14" cy="15" r="2.5" fill="#00F5D4" opacity="0.7" />
            </svg>
          </div>
          <span className="font-syne font-bold text-white/70 group-hover:text-white transition-colors">
            janbo<span className="text-cyan">.io</span>
          </span>
        </Link>

        {/* Copyright */}
        <p className="font-dm text-xs text-white/25 text-center">
          © 2025 janbo.io — Norwegian AI Studio. Building the future with words.
        </p>

        {/* LinkedIn */}
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="text-white/30 hover:text-cyan transition-colors duration-200"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
          </svg>
        </a>
      </div>
    </footer>
  );
}
