import { Mail, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-4">
        <div className="mb-10">
          <h2 className="text-3xl md:text-4xl font-bold">Let’s work together</h2>
          <p className="mt-2 text-neutral-600 dark:text-neutral-400">
            Have a project in mind or just want to say hi? Drop a message and I’ll get back soon.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-neutral-900/70 p-6">
            <form
              action="mailto:hello@example.com"
              method="post"
              encType="text/plain"
              className="grid gap-4"
            >
              <div>
                <label className="block text-sm font-medium mb-1">Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full rounded-lg border border-black/10 dark:border-white/10 bg-white/80 dark:bg-neutral-800/80 px-3 py-2 outline-none focus:border-indigo-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full rounded-lg border border-black/10 dark:border-white/10 bg-white/80 dark:bg-neutral-800/80 px-3 py-2 outline-none focus:border-indigo-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Message</label>
                <textarea
                  name="message"
                  rows={5}
                  required
                  className="w-full rounded-lg border border-black/10 dark:border-white/10 bg-white/80 dark:bg-neutral-800/80 px-3 py-2 outline-none focus:border-indigo-400"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-3 text-white shadow hover:bg-indigo-500 transition-colors"
              >
                <Send className="h-4 w-4" /> Send Message
              </button>
            </form>
          </div>

          <div className="rounded-2xl border border-black/10 dark:border-white/10 p-6 bg-gradient-to-br from-indigo-200/30 via-fuchsia-200/30 to-cyan-200/30 dark:from-indigo-700/10 dark:via-fuchsia-700/10 dark:to-cyan-700/10">
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-indigo-600" />
              <div>
                <p className="text-sm text-neutral-600 dark:text-neutral-400">Email</p>
                <a href="mailto:hello@example.com" className="font-medium hover:text-indigo-600">hello@example.com</a>
              </div>
            </div>

            <div className="mt-6">
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Elsewhere</p>
              <div className="mt-2 flex items-center gap-3 text-sm">
                <a href="#" className="hover:text-indigo-600">GitHub</a>
                <span className="opacity-40">•</span>
                <a href="#" className="hover:text-indigo-600">LinkedIn</a>
                <span className="opacity-40">•</span>
                <a href="#" className="hover:text-indigo-600">Twitter</a>
              </div>
            </div>

            <p className="mt-8 text-xs text-neutral-500">
              Prefer a calendar link or quick call? Mention it in your message and I’ll share options.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
