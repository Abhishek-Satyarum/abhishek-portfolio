import Image from "next/image";
import { Award } from "lucide-react";
import { ArrowUpRightIcon } from "@/components/ui/Icons";
import type { Certificate } from "@/content/certificates";

type CertificateGalleryProps = {
  certificates: Certificate[];
};

export default function CertificateGallery({
  certificates,
}: CertificateGalleryProps) {
  return (
    <div className="certificate-grid">
      {certificates.map((certificate) => {
        const destination = certificate.credentialUrl ?? certificate.image;
        const preview = certificate.image ? (
          <Image
            src={certificate.image}
            alt={`${certificate.title}, issued by ${certificate.issuer}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 33vw"
            className="certificate-image"
          />
        ) : (
          <div className="certificate-placeholder">
            <Award size={28} aria-hidden="true" />
            <span>Certificate preview not available</span>
          </div>
        );

        return (
          <article className="certificate-card" key={certificate.title}>
            <div className="certificate-preview">
              {destination ? (
                <a
                  href={destination}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="certificate-preview-link"
                  aria-label={`Open ${certificate.title}`}
                >
                  {preview}
                </a>
              ) : (
                preview
              )}
            </div>

            <div className="certificate-card-content">
              <div>
                <h3 className="certificate-title">{certificate.title}</h3>
                <p className="certificate-issuer">{certificate.issuer}</p>
                {certificate.year && (
                  <p className="certificate-year">{certificate.year}</p>
                )}
              </div>

              {destination && (
                <a
                  href={destination}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button button-text certificate-action"
                >
                  View Certificate
                  <ArrowUpRightIcon size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
