
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import BackToTop from "@/components/BackToTop";

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Navbar />

      <section className="mx-auto max-w-6xl px-6 pb-16 pt-14 md:pb-20 md:pt-20">
        <div className="mb-10 max-w-2xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-violet-400">
            Get in touch
          </p>

          <h1 className="text-3xl font-semibold tracking-tight text-white md:text-5xl">
            Let's build something
            <span className="text-violet-400"> meaningful.</span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-400 md:text-base">
            Have a project in mind, an opportunity, or simply want to connect?
            Send me a message. I'd love to hear from you.
          </p>
        </div>

        <div className="max-w-3xl">
          <ContactForm />
        </div>
      </section>

      <Footer />
      <BackToTop />
    </main>
  );
}
