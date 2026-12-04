import { profile } from "@/content/profile";
import {
  GitHubIcon,
  LeetCodeIcon,
  LinkedInIcon,
  MailIcon,
} from "@/components/ui/Icons";

type SocialLinksProps = {
  className?: string;
};

export default function SocialLinks({ className = "" }: SocialLinksProps) {
  return (
    <ul className={`social-links ${className}`.trim()}>
      {profile.socialLinks.map((link) => {
        const icon =
          link.label === "GitHub" ? (
            <GitHubIcon aria-hidden="true" />
          ) : link.label === "LinkedIn" ? (
            <LinkedInIcon aria-hidden="true" />
          ) : link.label === "LeetCode" ? (
            <LeetCodeIcon aria-hidden="true" />
          ) : (
            <MailIcon aria-hidden="true" />
          );
        const isEmail = link.label === "Email";

        return (
          <li key={link.label}>
            <a
              href={link.href}
              target={isEmail ? undefined : "_blank"}
              rel={isEmail ? undefined : "noopener noreferrer"}
              aria-label={link.label}
              title={link.label}
              className="social-link"
            >
              {icon}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
