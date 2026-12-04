
export type Project = {
  slug: string;
  title: string;
  description: string;
  category: string;
  featured: boolean;
  status: string;
  stack: string[];
  github: string;
  demo?: string;
  video?: string;
  image: string;
  overview: string;
  problem: string;
  solution: string;
  features: {
    title: string;
    description: string;
  }[];
  implementation: string[];
  takeaways: string[];
};

export const projects: Project[] = [
  {
    slug: "labellens-ai",
    title: "LabelLens AI",
    description:
      "An AI-powered food label analysis application that helps users understand ingredients, nutrition, allergens and product suitability through image-based analysis and product comparison.",
    category: "AI / Generative AI",
    featured: true,
    status: "Live",
    image: "/projects/labellens-ai.webp",
    stack: [
      "Python",
      "Streamlit",
      "Google Gemini",
      "Firebase",
      "Pandas",
      "Pillow",
    ],
    github: "https://github.com/Abhishek-Satyarum/LabelLens-AI",
    demo: "https://labellens-ai-eksmtqhneiwveqdefnpxmi.streamlit.app/",
    overview:
      "LabelLens AI makes packaged-food information easier to inspect. Users can analyze a label image, review ingredients, nutrition and allergens, then compare products and consider their suitability.",
    problem:
      "Important product details are printed across dense labels, making it difficult to quickly understand ingredients, additives and nutritional information when choosing food.",
    solution:
      "The application combines image-based label analysis with AI-powered interpretation to organize product information into useful categories. Product memory supports revisiting and comparing analyzed items, including personalized suitability checks.",
    features: [
      {
        title: "Food label image analysis",
        description:
          "Analyze a packaged-food label from an image and turn its contents into a more readable product overview.",
      },
      {
        title: "Ingredients and additives",
        description:
          "Review identified ingredients and additives without having to parse the full label at a glance.",
      },
      {
        title: "Nutrition and allergens",
        description:
          "Bring nutritional details and allergen information into the same product analysis.",
      },
      {
        title: "Personalized suitability",
        description:
          "Consider product information in relation to a user's suitability needs.",
      },
      {
        title: "Product memory and comparison",
        description:
          "Keep analyzed products available for later reference and compare product information.",
      },
    ],
    implementation: [
      "The Python and Streamlit application brings the image-analysis and product-review experience together in one interface.",
      "Google Gemini supports the AI-powered interpretation of food-label images.",
      "Firebase, Pandas and Pillow are also included in the project's technology stack.",
    ],
    takeaways: [
      "Designing image-based AI results around practical information people need to review.",
      "Connecting product analysis with memory and comparison instead of treating each label as an isolated result.",
      "Bringing AI interpretation, image handling and product information into a focused application workflow.",
    ],
  },

  {
    slug: "medicall",
    title: "MediCall",
    description:
      "An AI-powered voice receptionist that enables patients to check doctor availability and manage appointments through natural voice conversations.",
    category: "Voice AI / Healthcare",
    featured: true,
    status: "Video Demo",
    image: "/projects/medicall.webp",
    stack: [
      "React",
      "Python",
      "FastAPI",
      "Pipecat",
      "Google Gemini",
      "ElevenLabs",
      "SQLAlchemy",
      "SQLite",
    ],
    github: "https://github.com/Abhishek-Satyarum/Medicall",
    video: "https://youtu.be/YXT-Jv0FIDw",
    overview:
      "MediCall is a voice-based healthcare appointment assistant. Patients can speak naturally to check doctor availability and manage appointment bookings or cancellations.",
    problem:
      "Appointment tasks often require patients to navigate a series of separate steps. MediCall explores how a conversational voice interface can make availability checks and appointment management more direct.",
    solution:
      "A real-time voice receptionist connects conversational AI with backend appointment workflows. The assistant can check availability, book or cancel appointments, and confirm a phone number through spoken readback.",
    features: [
      {
        title: "Conversational voice receptionist",
        description:
          "Interact with an AI-powered receptionist through real-time voice conversations.",
      },
      {
        title: "Doctor availability",
        description:
          "Ask about doctor availability as part of the appointment conversation.",
      },
      {
        title: "Appointment management",
        description:
          "Manage appointment booking and cancellation through the assistant.",
      },
      {
        title: "Voice input and output",
        description:
          "Integrate speech-to-text and text-to-speech for spoken patient interactions.",
      },
      {
        title: "Appointment workflow actions",
        description:
          "Use Gemini function calling to connect conversational requests with appointment workflows.",
      },
      {
        title: "Phone-number confirmation",
        description:
          "Read a phone number back to the caller as a confirmation step.",
      },
    ],
    implementation: [
      "The React interface and Python FastAPI backend support the application and its appointment workflows.",
      "Pipecat, Google Gemini and ElevenLabs are part of the voice and conversational AI stack.",
      "SQLAlchemy and SQLite are also included in the project's technology stack.",
    ],
    takeaways: [
      "Connecting real-time voice interaction with actions that need to be handled by an application backend.",
      "Using function calling to bridge conversational requests and appointment workflows.",
      "Treating speech input, spoken responses and confirmation steps as part of one interaction.",
    ],
  },

  {
    slug: "multi-modal-visual-novel",
    title: "Multi-Modal Visual Novel",
    description:
      "An interactive storytelling application combining text, visuals and AI-generated content to create dynamic, immersive narrative experiences.",
    category: "Generative AI",
    featured: true,
    status: "Local",
    image: "/projects/multi-modal-visual-novel.webp",
    stack: [
      "Python",
      "Generative AI",
      "Streamlit",
    ],
    github:
      "https://github.com/Abhishek-Satyarum/The-Multi-Modal-Visual-Novel",
    overview:
      "Multi-Modal Visual Novel is a locally run storytelling application that combines text, visuals and generative AI to explore more dynamic narrative experiences.",
    problem:
      "A text-only story offers a limited way to explore the possibilities of interactive and visual storytelling. This project explores how generated content can make a narrative experience feel more varied.",
    solution:
      "The application brings interactive storytelling and AI-assisted, multi-modal content generation into a Python and Streamlit experience. It currently runs locally and does not have a public live demo.",
    features: [
      {
        title: "Interactive storytelling",
        description:
          "Explore a narrative experience designed around interaction rather than static text alone.",
      },
      {
        title: "AI-assisted narrative generation",
        description:
          "Use generative AI as part of creating dynamic story content.",
      },
      {
        title: "Multi-modal content",
        description:
          "Combine text and visuals in a storytelling experience.",
      },
      {
        title: "Interactive application experience",
        description:
          "Bring story content and user interaction together in an application interface.",
      },
    ],
    implementation: [
      "The project is a Python application presented with Streamlit.",
      "Generative AI is used for content creation; the project description does not specify a particular model or content-generation API.",
      "The application currently runs locally, with no public live demo.",
    ],
    takeaways: [
      "Exploring how generated content can support interactive storytelling.",
      "Thinking about text and visuals as complementary parts of a narrative experience.",
      "Building a focused application around an experimental, multi-modal idea.",
    ],
  },

  {
    slug: "git-secret-prevention",
    title: "Git Secret Prevention",
    description:
      "An open-source developer security tool that scans staged changes before a commit, helping prevent accidental exposure of API keys, credentials and other sensitive information.",
    category: "Developer Tool / Security",
    featured: true,
    status: "Open Source",
    image: "/projects/git-secret-prevention.webp",
    stack: [
      "Python",
      "Git Hooks",
      "JSON",
      "Regex",
      "CLI",
    ],
    github:
      "https://github.com/Abhishek-Satyarum/Git_Secret_Prevention",
    overview:
      "Git Secret Prevention is an open-source developer security tool that scans staged changes before a commit, helping catch accidental additions of credentials and other sensitive values.",
    problem:
      "Sensitive values such as API keys, credentials and database URLs can be included in a commit by mistake. Once pushed, they may be exposed in a repository's history.",
    solution:
      "The tool uses a Git pre-commit hook to scan staged changes with regex and configurable JSON-based rules. It is a practical layer of detection, not a guarantee against every possible secret leak.",
    features: [
      {
        title: "Pre-commit scanning",
        description:
          "Scan staged changes as part of the Git commit workflow.",
      },
      {
        title: "Pattern-based detection",
        description:
          "Use regex and rules to flag values that match configured secret patterns.",
      },
      {
        title: "Credential coverage",
        description:
          "Include detection patterns for API keys, credentials, private keys and database URLs.",
      },
      {
        title: "Configurable JSON rules",
        description:
          "Adjust detection rules through JSON configuration.",
      },
    ],
    implementation: [
      "A Git hook places scanning in the pre-commit workflow and checks staged changes.",
      "Regex-based matching and JSON configuration provide a rule-driven approach to detection.",
      "The Python CLI is intended as a helpful safeguard; pattern-based scanning cannot guarantee that every sensitive value will be detected.",
    ],
    takeaways: [
      "Placing a lightweight security check close to the commit action where accidental exposure can occur.",
      "Balancing useful defaults with configurable patterns for different kinds of sensitive data.",
      "Communicating the limits of pattern-based secret detection alongside its practical value.",
    ],
  },
];
