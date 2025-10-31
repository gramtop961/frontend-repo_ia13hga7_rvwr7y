import { useState, useEffect } from 'react';
import { Menu, X, Rocket } from 'lucide-react';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#home', label: 'Home' },
    { href: '#projects', label: 'Projects' },
    { href: '#about', label: 'About' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-colors ${
      scrolled ? 'backdrop-blur bg-white/60 dark:bg-neutral-900/60' : ''
    }`}>
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <a href="#home" className="flex items-center gap-2 font-semibold">
          <Rocket className="h-5 w-5 text-indigo-600" />
          <span>MyPortfolio</span>
        </a>

        <div className="hidden md:flex items-center gap-6 text-sm">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-indigo-600 transition-colors">
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-full bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-500 transition-colors"
          >
            Hire Me
          </a>
        </div>

        <button
          className="md:hidden p-2 rounded-md hover:bg-black/5 dark:hover:bg-white/5"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-black/10 dark:border-white/10 bg-white/80 dark:bg-neutral-900/80 backdrop-blur">
          <div className="mx-auto max-w-6xl px-4 py-4 flex flex-col gap-3">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-2 hover:text-indigo-600"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex w-fit rounded-full bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-500"
            >
              Hire Me
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
