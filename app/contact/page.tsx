
import ContactForm from "@/components/ContactForm";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Contact",
  description:
    "Get in touch with Abhishek Satyarum about projects, collaborations and opportunities.",
  pathname: "/contact",
});

const contactLinks = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/abhisheksatyarum05/",
  },
  {
    label: "GitHub",
    href: "https://github.com/Abhishek-Satyarum",
  },
  {
    label: "LeetCode",
    href: "https://leetcode.com/u/Abhishek-Satyarum/",
  },
];

export default function ContactPage() {
  return (
    <main>
      <section className="page-intro contact-page-intro">
        <Container>
          <div className="contact-layout">
            <div className="contact-copy">
              <SectionHeading
                level={1}
                eyebrow="Get in touch"
                title={
                  <>
                    Let&apos;s build something
                    <span className="accent-text"> meaningful.</span>
                  </>
                }
                description="Have a project in mind, an opportunity, or simply want to connect? I'm always open to meaningful conversations, collaborations and opportunities."
                className="contact-heading"
              />

              <div className="contact-direct">
                <p className="eyebrow">Direct contact</p>
                <a
                  className="contact-email"
                  href="mailto:satyarumabhishek@gmail.com"
                >
                  satyarumabhishek@gmail.com
                </a>
                <ul className="contact-profile-links">
                  {contactLinks.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href="/resume/Abhishek-CV-Resume.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Resume
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="contact-form-wrap">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
