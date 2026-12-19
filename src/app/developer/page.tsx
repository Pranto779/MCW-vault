import Link from "next/link";
import {
  ArrowLeft,
  Code2,
  MessageCircle,
  MapPin,
  Sparkles,
  Mail,
} from "lucide-react";

const skills = [
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "JavaScript",
  "ES6",
  "ECMAScript",
  "TypeScript",
  "React.js",
  "Next.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "Better Auth",
  "SSLCommerz",
  "Stripe",
];

export default function DeveloperPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#080b16] px-5 py-16">
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-32 top-10 h-80 w-80 rounded-full bg-violet-600/15 blur-[120px]" />
      <div className="pointer-events-none absolute -right-32 bottom-10 h-80 w-80 rounded-full bg-indigo-600/15 blur-[120px]" />

      <div className="relative w-full max-w-2xl">
        {/* Back Button */}
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-400 transition hover:text-violet-400"
        >
          <ArrowLeft size={17} />
          Back to Home
        </Link>

        <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#111827]/90 shadow-2xl shadow-black/30">
          {/* Header */}
          <div className="relative bg-gradient-to-br from-violet-700 via-indigo-700 to-[#111827] px-6 py-12 text-center sm:px-10">
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border-4 border-white/20 bg-white/10 text-4xl font-black text-white shadow-xl backdrop-blur">
              P
            </div>

            <h1 className="mt-5 text-3xl font-black text-white">
              Pranto Ray
            </h1>

            <p className="mt-2 text-sm font-medium tracking-wide text-violet-200">
              MERN Stack Developer • Lifelong Learner
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs text-white">
              <MapPin size={14} />
              Bangladesh
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8 p-6 sm:p-10">
            {/* About Me */}
            <div>
              <div className="mb-3 flex items-center gap-2 text-violet-400">
                <Sparkles size={19} />
                <h2 className="font-bold">About Me</h2>
              </div>

              <p className="text-sm leading-7 text-gray-400">
                Hello! I&apos;m Pranto Ray, a passionate MERN Stack Developer
                who loves building modern, responsive and user-friendly
                web applications. I enjoy working with MongoDB,
                Express.js, React.js and Node.js to develop full-stack
                applications. I&apos;m also exploring Next.js, authentication
                systems and payment gateway integrations. I&apos;m always
                learning new technologies and improving my development
                skills.
              </p>
            </div>

            {/* Skills */}
            <div>
              <div className="mb-4 flex items-center gap-2 text-violet-400">
                <Code2 size={19} />
                <h2 className="font-bold">Skills & Technologies</h2>
              </div>

              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold text-gray-300 transition hover:border-violet-500/50 hover:bg-violet-500/10 hover:text-violet-400"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <div className="mb-4 flex items-center gap-2 text-violet-400">
                <MessageCircle size={19} />
                <h2 className="font-bold">Get In Touch</h2>
              </div>

              <div className="space-y-3">
                <a
                  href="https://wa.me/8801951066952"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 rounded-xl bg-green-600 px-5 py-4 font-bold text-white shadow-lg shadow-green-600/20 transition hover:-translate-y-1 hover:bg-green-500"
                >
                  <MessageCircle size={21} />
                  WhatsApp: 01951066952
                </a>

                <a
                  href="mailto:pranto77268@gmail.com"
                  className="flex items-center justify-center gap-3 rounded-xl border border-violet-500/30 bg-violet-500/10 px-5 py-4 font-bold text-violet-300 transition hover:-translate-y-1 hover:bg-violet-500/20"
                >
                  <Mail size={21} />
                  Email: pranto77268@gmail.com
                </a>
              </div>
            </div>

            {/* Footer */}
            <div className="border-t border-white/10 pt-6 text-center">
              <p className="text-xs text-gray-500">
                Designed & Developed with ❤️ by Pranto Ray
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
