
export type MomentAspectRatio = "wide" | "landscape" | "square" | "portrait";

export type MomentImage = {
  id: string;
  src?: string;
  alt: string;
  aspectRatio: MomentAspectRatio;
  caption?: string;
};

export type ExperienceImage = MomentImage;
export type TrekkingImage = MomentImage;

export type ExperienceLayout =
  | "single"
  | "overlap-left"
  | "overlap-right"
  | "triptych";

export type Experience = {
  id: string;
  number: number;
  title: string;
  category: string;
  organization?: string;
  role?: string;
  project?: string;
  idea?: string;
  date: string;
  description: string;
  layout: ExperienceLayout;
  images: ExperienceImage[];
};

export type TrekkingLocation = {
  id: string;
  name: string;
  location: string;
  description?: string;
  enabled: boolean;
  layout: "lead" | "supporting";
  images: TrekkingImage[];
};

export const openingImages: MomentImage[] = [
  {
    id: "opening-feature",
    src: "/moments/opening-feature.jpg",
    alt: "A quiet sunset over the water",
    aspectRatio: "landscape",
  },
  {
    id: "opening-detail",
    src: "/moments/opening-detail.jpg",
    alt: "Pink flowers surrounded by green foliage",
    aspectRatio: "portrait",
  },
  {
    id: "opening-small",
    src: "/moments/opening-small.jpg",
    alt: "A butterfly resting on a plant",
    aspectRatio: "portrait",
  },
];

export const experiences: Experience[] = [
  {
    id: "hacktoberfest-hack-day-pune",
    number: 1,
    title: "Hacktoberfest Hack Day Pune",
    category: "Developer Community / Hackathon",
    role: "Participant",
    date: "25 October 2026",
    description:
      "An opportunity to step into a collaborative developer environment, connect with fellow builders, exchange ideas and learn through shared experiences. The event was a reminder of how much growth happens when developers come together to build and learn.",
    layout: "overlap-left",
    images: [
      {
        id: "hacktoberfest-main",
        src: "/moments/hacktoberfest-main.jpg",
        alt: "At Hacktoberfest Hack Day Pune",
        aspectRatio: "portrait",
      },
      {
        id: "hacktoberfest-support",
        src: "/moments/hacktoberfest-support.jpg",
        alt: "The Hacktoberfest Hack Day Pune event space",
        aspectRatio: "portrait",
      },
    ],
  },
  {
    id: "hackcelestial-3",
    number: 2,
    title: "HackCelestial 3.0",
    category: "Hackathon",
    organization: "Pillai University",
    project: "HOSPIX",
    date: "26–27 September 2026",
    description:
      "An intense 24-hour hackathon experience that brought teamwork, creativity and problem-solving together. Our team worked on HOSPIX, an idea designed around the needs of renters and event managers. Beyond building, the experience taught me to think under pressure, collaborate effectively and turn ideas into something tangible.",
    layout: "overlap-right",
    images: [
      {
        id: "hackcelestial-main",
        src: "/moments/hackcelestial-main.jpg",
        alt: "A detail from the HackCelestial 3.0 experience",
        aspectRatio: "portrait",
      },
      {
        id: "hackcelestial-support",
        src: "/moments/hackcelestial-support.jpg",
        alt: "The HackCelestial 3.0 event auditorium",
        aspectRatio: "landscape",
      },
    ],
  },
  {
    id: "beyond-bytes",
    number: 3,
    title: "Beyond Bytes",
    category: "Speaking / Knowledge Sharing",
    organization: "SHAIDS, DMCE",
    role: "Speaker",
    date: "4 September 2026",
    description:
      "An opportunity to step beyond learning and share knowledge with others. Speaking at Beyond Bytes gave me the chance to engage with students and explore practical technologies across Python, SQL, Snowflake, Streamlit and the Gemini API. It was a valuable experience in communication, knowledge sharing and making technical concepts approachable.",
    layout: "single",
    images: [
      {
        id: "beyond-bytes-main",
        src: "/moments/beyond-bytes-main.jpg",
        alt: "Sharing knowledge with students at Beyond Bytes",
        aspectRatio: "portrait",
      },
    ],
  },
  {
    id: "eureka-pitching",
    number: 4,
    title: "Eureka — Pitching",
    category: "Entrepreneurship / Pitching",
    organization: "E-Cell, DMCE",
    role: "Pitching participant",
    idea: "ApniDukaan",
    date: "24 August 2026",
    description:
      "An opportunity to take an idea beyond the development stage and communicate its value. Pitching ApniDukaan at Eureka gave me exposure to presenting a solution, thinking about real-world problems, explaining its potential and experiencing the entrepreneurial mindset.",
    layout: "single",
    images: [
      {
        id: "eureka-main",
        src: "/moments/eureka-main.jpg",
        alt: "Presenting during the Eureka pitching experience",
        aspectRatio: "landscape",
      },
    ],
  },
  {
    id: "ai-spark-sparsh",
    number: 5,
    title: "AI Spark",
    category: "Mini-Project Competition",
    organization: "Department of Artificial Intelligence and Data Science",
    role: "Team participant",
    project: "SPARSH (group project)",
    date: "2 April 2026",
    description:
      "Participating in AI Spark and building SPARSH, a group project, was a valuable team experience. Working together on a mini-project gave us an opportunity to apply our ideas, coordinate our efforts and learn through the process of building and presenting our work. It strengthened my appreciation for teamwork and practical learning.",
    layout: "single",
    images: [
      {
        id: "ai-spark-main",
        src: "/moments/ai-spark-main.jpg",
        alt: "At AI Spark with the SPARSH team",
        aspectRatio: "portrait",
      },
    ],
  },
  {
    id: "dev-heat-iiit-surat",
    number: 6,
    title: "Dev Heat — IIIT Surat",
    category: "Developer Event",
    organization: "IIIT Surat",
    date: "14 February 2026",
    description:
      "An opportunity to experience a developer-focused event at IIIT Surat, connect with the wider technology community and gain fresh perspectives. Events like these remind me that learning extends beyond classrooms through conversations, shared experiences and exposure to different approaches.",
    layout: "triptych",
    images: [
      {
        id: "dev-heat-main",
        src: "/moments/dev-heat-main.jpg",
        alt: "Sunset view during the Dev Heat experience",
        aspectRatio: "square",
      },
      {
        id: "dev-heat-support-one",
        src: "/moments/dev-heat-support-one.jpg",
        alt: "A view of the IIIT Surat campus",
        aspectRatio: "landscape",
      },
      {
        id: "dev-heat-support-two",
        src: "/moments/dev-heat-support-two.jpg",
        alt: "A view across the water near the Dev Heat location",
        aspectRatio: "landscape",
      },
    ],
  },
];

export const trekkingLocations: TrekkingLocation[] = [
  {
    id: "peb-fort",
    name: "Peb Fort",
    location: "Neral, Maharashtra",
    enabled: true,
    layout: "lead",
    images: [
      {
        id: "peb-fort-main",
        src: "/moments/peb-fort-main.jpg",
        alt: "At the Peb Fort summit",
        aspectRatio: "portrait",
      },
      {
        id: "peb-fort-support",
        src: "/moments/peb-fort-support.jpg",
        alt: "A forest trail along the Peb Fort trek",
        aspectRatio: "landscape",
      },
    ],
  },
  {
    id: "mahuli-gad",
    name: "Mahuli Gad",
    location: "Maharashtra",
    enabled: true,
    layout: "supporting",
    images: [
      {
        id: "mahuli-gad-main",
        src: "/moments/mahuli-gad-main.jpg",
        alt: "A panoramic view of the Mahuli Gad landscape",
        aspectRatio: "landscape",
      },
      {
        id: "mahuli-gad-support-one",
        src: "/moments/mahuli-gad-support-one.jpg",
        alt: "A fort entrance along the Mahuli Gad trek",
        aspectRatio: "portrait",
      },
      {
        id: "mahuli-gad-support-two",
        src: "/moments/mahuli-gad-support-two.jpg",
        alt: "A view from the Mahuli Gad summit",
        aspectRatio: "portrait",
      },
    ],
  },
  {
    id: "matheran",
    name: "Matheran",
    location: "Maharashtra",
    enabled: false,
    layout: "supporting",
    images: [
      {
        id: "matheran-main",
        alt: "Photograph from Matheran",
        aspectRatio: "wide",
      },
      {
        id: "matheran-support",
        alt: "Supporting photograph from Matheran",
        aspectRatio: "landscape",
      },
    ],
  },
];
