import Spline from '@splinetool/react-spline';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-[90vh] md:min-h-screen pt-24">
      <div className="absolute inset-0">
        <Spline
          scene="https://prod.spline.design/VJLoxp84lCdVfdZu/scene.splinecode"
          style={{ width: '100%', height: '100%' }}
        />
      </div>

      <div className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 md:grid-cols-2 gap-8 px-4 py-16">
        <div className="backdrop-blur-sm bg-white/60 dark:bg-neutral-900/60 rounded-2xl p-6 md:p-8 border border-black/10 dark:border-white/10">
          <p className="text-sm uppercase tracking-widest text-indigo-600 font-semibold">Hello, I’m</p>
          <h1 className="mt-2 text-4xl md:text-6xl font-extrabold leading-tight">
            Your Name
          </h1>
          <p className="mt-4 text-neutral-700 dark:text-neutral-300">
            A frontend-focused developer crafting delightful, performant experiences. I blend modern design with robust engineering to build products people love.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-3 text-white shadow hover:bg-indigo-500 transition-colors"
            >
              View Projects <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-black/10 dark:border-white/15 bg-white/70 dark:bg-neutral-900/70 px-5 py-3 hover:border-indigo-400 hover:text-indigo-600 transition-colors"
            >
              Get in touch
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 text-xs text-neutral-600 dark:text-neutral-400">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/70 dark:bg-neutral-800/70 px-3 py-1 border border-black/10 dark:border-white/10">React</span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/70 dark:bg-neutral-800/70 px-3 py-1 border border-black/10 dark:border-white/10">TypeScript</span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/70 dark:bg-neutral-800/70 px-3 py-1 border border-black/10 dark:border-white/10">Tailwind</span>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/70 dark:bg-neutral-800/70 px-3 py-1 border border-black/10 dark:border-white/10">Node</span>
          </div>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-b from-transparent via-white/20 to-white/60 dark:via-neutral-900/20 dark:to-neutral-900/60"></div>
        </div>
      </div>
    </section>
  );
}
