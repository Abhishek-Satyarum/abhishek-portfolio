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

export type Experience = {
  id: string;
  number: number;
  title: string;
  category: string;
  organization?: string;
  date: string;
  description: string;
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
    alt: "Placeholder for a featured event photograph",
    aspectRatio: "wide",
  },
  {
    id: "opening-detail",
    alt: "Placeholder for a supporting event photograph",
    aspectRatio: "landscape",
  },
  {
    id: "opening-small",
    alt: "Placeholder for a smaller journal photograph",
    aspectRatio: "square",
  },
];

export const experiences: Experience[] = [
  {
    id: "hackcelestial-3",
    number: 1,
    title: "HACKCELESTIAL 3.0",
    category: "Hackathon",
    organization: "Pillai University",
    date: "Date to add",
    description:
      "A 24-hour hackathon experience that pushed us to build, collaborate and adapt under pressure, including a surprise challenge at 2 AM.",
    images: [
      {
        id: "hackcelestial-main",
        alt: "Placeholder photograph from HACKCELESTIAL 3.0",
        aspectRatio: "wide",
      },
      {
        id: "hackcelestial-support",
        alt: "Placeholder supporting photograph from HACKCELESTIAL 3.0",
        aspectRatio: "square",
      },
    ],
  },
  {
    id: "ai-spark",
    number: 2,
    title: "AI Spark",
    category: "Competition",
    organization: "Department of AI & Data Science",
    date: "Date to add",
    description:
      "Mini-Project Competition organized by the Department of AI & Data Science.",
    images: [
      {
        id: "ai-spark-main",
        alt: "Placeholder photograph from the AI Spark mini-project competition",
        aspectRatio: "wide",
      },
      {
        id: "ai-spark-support-one",
        alt: "Placeholder supporting photograph from AI Spark",
        aspectRatio: "portrait",
      },
      {
        id: "ai-spark-support-two",
        alt: "Second placeholder supporting photograph from AI Spark",
        aspectRatio: "landscape",
      },
    ],
  },
  {
    id: "devheat",
    number: 3,
    title: "DevHeat",
    category: "Developer Event",
    organization: "IIIT Surat",
    date: "Date to add",
    description: "Add a short description of this experience.",
    images: [
      {
        id: "devheat-main",
        alt: "Placeholder photograph from DevHeat at IIIT Surat",
        aspectRatio: "wide",
      },
    ],
  },
  {
    id: "hackwithpune",
    number: 4,
    title: "HackwithPune",
    category: "Community / Open Source",
    organization: "Hacktoberfest",
    date: "Date to add",
    description: "Participated as part of Hacktoberfest.",
    images: [
      {
        id: "hackwithpune-main",
        alt: "Placeholder photograph from HackwithPune",
        aspectRatio: "wide",
      },
      {
        id: "hackwithpune-support",
        alt: "Placeholder supporting photograph from HackwithPune",
        aspectRatio: "portrait",
      },
    ],
  },
  {
    id: "beyond-bytes",
    number: 5,
    title: "Beyond Bytes",
    category: "Speaking",
    organization: "SHAIDS",
    date: "Date to add",
    description:
      "A technical learning session where I spoke to juniors about Snowflake and Google AI Studio with Gemini.",
    images: [
      {
        id: "beyond-bytes-main",
        alt: "Placeholder photograph from the Beyond Bytes technical event",
        aspectRatio: "wide",
      },
    ],
  },
  {
    id: "eureka",
    number: 6,
    title: "Eureka",
    category: "Pitching",
    date: "Date to add",
    description: "Pitched at Eureka.",
    images: [
      {
        id: "eureka-main",
        alt: "Placeholder photograph from Eureka",
        aspectRatio: "wide",
      },
      {
        id: "eureka-support",
        alt: "Placeholder supporting photograph from Eureka",
        aspectRatio: "square",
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
        alt: "Placeholder photograph from the Peb Fort trail in Neral",
        aspectRatio: "wide",
      },
      {
        id: "peb-fort-support",
        alt: "Placeholder supporting photograph from Peb Fort",
        aspectRatio: "square",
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
        alt: "Placeholder photograph from Mahuli Gad",
        aspectRatio: "landscape",
      },
      {
        id: "mahuli-gad-support-one",
        alt: "Placeholder supporting photograph from Mahuli Gad",
        aspectRatio: "portrait",
      },
      {
        id: "mahuli-gad-support-two",
        alt: "Second placeholder supporting photograph from Mahuli Gad",
        aspectRatio: "square",
      },
    ],
  },
  {
    id: "matheran",
    name: "Matheran",
    location: "Maharashtra",
    enabled: false,
    layout: "supporting",
    images: [],
  },
];
