
export type Certificate = {
  title: string;
  issuer: string;
  year?: string;
  image?: string;
  credentialUrl?: string;
};

export const certificates: Certificate[] = [
  {
    title: "MirAI — Internship Certificate",
    issuer: "MirAI",
    image: "/certificates/mirai-internship.jpg",
  },
  {
    title: "Google Student Ambassador",
    issuer: "Google",
    image: "/certificates/google-student-ambassador.png",
  },
  {
    title: "GirlScript Summer of Code",
    issuer: "GirlScript Summer of Code",
    image: "/certificates/gssoc.jpg",
  },
];
