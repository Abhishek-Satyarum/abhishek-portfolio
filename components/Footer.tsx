import Link from "next/link";
import { profile } from "@/content/profile";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06]">
      <div className="mx-auto max-w-6xl px-6 py-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-white">
              {profile.name}
              <span className="text-violet-400">.</span>
            </p>

            <p className="mt-1 text-xs text-zinc-500">
              Building ideas into things that work.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-5 gap-y-3">
            {profile.socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.label === "Email" ? undefined : "_blank"}
                rel={
                  link.label === "Email"
                    ? undefined
                    : "noopener noreferrer"
                }
                className="text-xs text-zinc-500 transition-colors hover:text-violet-300"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-4">
          <p className="text-xs text-zinc-600">
            © {new Date().getFullYear()} Abhishek Satyarum
          </p>

          <Link
            href="#top"
            className="text-xs text-zinc-500 transition-colors hover:text-violet-300"
          >
            Back to top ↑
          </Link>
        </div>
      </div>
    </footer>
  );
}