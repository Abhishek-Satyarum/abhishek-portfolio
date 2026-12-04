import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/ui/Icons";
import Container from "@/components/ui/Container";
import SocialLinks from "@/components/ui/SocialLinks";
import CurrentYear from "@/components/ui/CurrentYear";
import { profile } from "@/content/profile";

export default function Footer() {
  return (
    <footer className="site-footer">
      <Container>
        <div className="footer-main">
          <div>
            <p className="eyebrow">Have something in mind?</p>
            <h2 className="footer-title">
              Have an idea?
              <br />
              <span>Let&apos;s build something meaningful.</span>
            </h2>
            <Link href="/contact" className="button button-text">
              Start a conversation
              <ArrowUpRightIcon size={15} aria-hidden="true" />
            </Link>
          </div>
          <SocialLinks />
        </div>

        <div className="footer-bottom">
          <p>
            © <CurrentYear /> {profile.name}. All rights reserved.
          </p>
          <p>Designed &amp; built with curiosity by Abhishek.</p>
        </div>
      </Container>
    </footer>
  );
}
