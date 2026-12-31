const footerLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#05050a]/40 backdrop-blur-md border-t border-white/5 relative z-10">
      {/* Top Neon Accent */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

      <div className="max-w-6xl mx-auto px-6 py-8 sm:px-12 sm:py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Brand */}
        <div className="text-center md:text-left">
          <a
            href="#"
            className="text-base font-black tracking-widest bg-gradient-to-r from-cyan-400 to-indigo-400 bg-clip-text text-transparent drop-shadow-[0_0_10px_rgba(34,211,238,0.3)]"
          >
            RUPESH PRADHAN
          </a>
          <p className="text-xs text-gray-500 tracking-wide mt-1">
            Full Stack Developer
          </p>
        </div>

        {/* Middle: Navigation Links */}
        <ul className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 text-xs font-semibold tracking-wider uppercase text-gray-400">
          {footerLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="hover:text-cyan-400 transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Copyright */}
        <div className="text-xs text-gray-500 font-medium tracking-wide text-center md:text-right">
          &copy; {currentYear} Rupesh Pradhan. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
