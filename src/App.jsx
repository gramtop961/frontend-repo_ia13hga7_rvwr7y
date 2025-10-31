import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Contact from './components/Contact';

function App() {
  return (
    <div className="min-h-screen bg-[radial-gradient(40%_40%_at_70%_10%,rgba(99,102,241,0.15),transparent),radial-gradient(30%_30%_at_20%_60%,rgba(236,72,153,0.12),transparent)] text-neutral-900 dark:text-neutral-100 selection:bg-indigo-500/30 selection:text-indigo-900">
      <Navbar />
      <main className="scroll-smooth">
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>
      <footer className="mt-10 border-t border-black/10 dark:border-white/10 py-10">
        <div className="mx-auto max-w-6xl px-4 text-sm text-neutral-600 dark:text-neutral-400 flex flex-col md:flex-row items-center justify-between gap-2">
          <p>© {new Date().getFullYear()} Your Name. All rights reserved.</p>
          <p>
            Built with React + Tailwind. 3D hero by Spline.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
