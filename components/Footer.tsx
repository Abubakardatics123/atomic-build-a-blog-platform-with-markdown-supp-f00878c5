import Link from "next/link";
import { Github, Twitter, Linkedin, Mail, FileText } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/50 mt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="flex items-center gap-2 font-serif font-bold text-lg text-slate-900 dark:text-slate-100 mb-3"
            >
              <FileText className="w-5 h-5 text-sky-500" />
              DevBlog
            </Link>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Thoughts on web development, TypeScript, and building things that matter.
            </p>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3 uppercase tracking-wider">
              Navigation
            </h3>
            <ul className="space-y-2">
              {[
                { href: "/", label: "Home" },
                { href: "/tags", label: "Tags" },
                { href: "/search", label: "Search" },
                { href: "/about", label: "About" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-500 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3 uppercase tracking-wider">
              Connect
            </h3>
            <div className="flex gap-3">
              {[
                { href: "https://github.com/alexmorgan", icon: Github, label: "GitHub" },
                { href: "https://twitter.com/alexmorgan", icon: Twitter, label: "Twitter" },
                { href: "https://linkedin.com/in/alexmorgan", icon: Linkedin, label: "LinkedIn" },
                { href: "mailto:alex@devblog.io", icon: Mail, label: "Email" },
              ].map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="p-2 rounded-lg text-slate-500 dark:text-slate-400 hover:text-sky-600 dark:hover:text-sky-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-xs text-slate-400 dark:text-slate-500">
            © {new Date().getFullYear()} DevBlog by Alex Morgan. All rights reserved.
          </p>
          <p className="text-xs text-slate-400 dark:text-slate-500">
            Built with Next.js 14 & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
