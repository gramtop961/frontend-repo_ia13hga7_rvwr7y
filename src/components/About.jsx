export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-4 grid gap-10 md:grid-cols-2 items-center">
        <div className="order-2 md:order-1">
          <h2 className="text-3xl md:text-4xl font-bold">About Me</h2>
          <p className="mt-4 text-neutral-700 dark:text-neutral-300">
            I’m a product-minded engineer with a love for thoughtful design, fast UIs, and clean code. I thrive where creativity meets engineering — turning complex ideas into polished, intuitive experiences.
          </p>
          <p className="mt-3 text-neutral-700 dark:text-neutral-300">
            My toolbox includes React, TypeScript, Tailwind, and Node. I care deeply about accessibility, performance, and subtle interactions that make interfaces feel alive.
          </p>
        </div>
        <div className="order-1 md:order-2">
          <div className="aspect-square rounded-3xl bg-gradient-to-br from-indigo-400/30 via-fuchsia-400/20 to-cyan-400/20 dark:from-indigo-600/20 dark:via-fuchsia-600/15 dark:to-cyan-600/15 border border-black/10 dark:border-white/10" />
        </div>
      </div>
    </section>
  );
}
