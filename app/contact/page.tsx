
import ContactForm from "@/components/ContactForm";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";

export default function ContactPage() {
  return (
    <main>
      <section className="page-intro">
        <Container>
          <SectionHeading
            level={1}
            eyebrow="Get in touch"
            title={
              <>
                Let&apos;s build something
                <span className="accent-text"> meaningful.</span>
              </>
            }
            description="Have a project in mind, an opportunity, or simply want to connect? Send me a message. I'd love to hear from you."
            className="mb-8"
          />
          <div className="max-w-3xl">
          <ContactForm />
          </div>
        </Container>
      </section>
    </main>
  );
}
