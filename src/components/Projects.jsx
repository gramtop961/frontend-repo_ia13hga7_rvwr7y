import { Github, ExternalLink } from 'lucide-react';

const projects = [
  {
    title: 'Interactive Dashboard',
    description:
      'A data-rich dashboard with real-time charts, theming, and fluid interactions.',
    tags: ['React', 'Recharts', 'Tailwind'],
    links: {
      github: '#',
      live: '#',
    },
  },
  {
    title: 'E-commerce Storefront',
    description:
      'Fast product browsing, server-driven search, cart + checkout flows.',
    tags: ['Vite', 'TypeScript', 'Stripe'],
    links: {
      github: '#',
      live: '#',
    },
  },
  {
    title: '3D Portfolio Concept',
    description:
      'Playful 3D interactions using Spline and lightweight WebGL techniques.',
    tags: ['Spline', 'Three', 'Animations'],
    links: {
      github: '#',
      live: '#',
    },
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">Selected Work</h2>
            <p className="mt-2 text-neutral-600 dark:text-neutral-400">
              A snapshot of things I’ve designed and engineered recently.
            </p>
          </div>
          <a href="#contact" className="hidden md:inline-block rounded-full border px-4 py-2 hover:text-indigo-600 hover:border-indigo-400">
            Start a project
          </a>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <article
              key={p.title}
              className="group rounded-2xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-neutral-900/70 p-5 backdrop-blur hover:-translate-y-1 hover:shadow-lg transition-all"
            >
              <div className="aspect-video w-full rounded-xl bg-gradient-to-br from-indigo-300/40 to-fuchsia-300/40 dark:from-indigo-600/20 dark:to-fuchsia-600/20" />
              <h3 className="mt-4 text-xl font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">{p.description}</p>
              <div className="mt-3 flex flex-wrap gap-2 text-xs">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-black/10 dark:border-white/10 bg-white/60 dark:bg-neutral-800/60 px-2 py-1"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-3">
                <a href={p.links.github} className="inline-flex items-center gap-1 text-sm hover:text-indigo-600">
                  <Github className="h-4 w-4" /> Code
                </a>
                <a href={p.links.live} className="inline-flex items-center gap-1 text-sm hover:text-indigo-600">
                  <ExternalLink className="h-4 w-4" /> Live
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
