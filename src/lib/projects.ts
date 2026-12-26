interface Project {
  title: string;
  stack: string;
  description: string;
  repository: string;
  demo?: string;
  image: string;
}

export const projects: Project[] = [
  {
    title: "EdgeRAG",
    stack: "Python / FastAPI / React / TypeScript / BM25 / Cross-encoder / Ollama",
    description: "Local-first document Q&A that retrieves, reranks, and cites exact passages or abstains. Precision@5 rose from 60% to 91% across 3,200 chunks from 607 pages, with 55 backend tests in CI.",
    repository: "https://github.com/tanmaytyagii/EdgeRAG",
    image: "edgerag.webp",
  },
  {
    title: "Ocasio",
    stack: "React / TypeScript / Vite / Tailwind CSS / Supabase Auth",
    description: "Built an event marketplace end to end during my Sopra Steria internship. Customers book vendors, and vendors manage onboarding and bookings. I built reusable UI and an in-app assistant.",
    repository: "https://github.com/tanmaytyagii/Ocasio",
    image: "ocasio.webp",
  },
  {
    title: "MoodFlix",
    stack: "React / TypeScript / Tailwind CSS / TMDB API / Python / NLTK",
    description: "A movie discovery app that classifies plain-language input into seven emotional states. I worked on mood classification, recommendations, and the TMDB integration.",
    repository: "https://github.com/tanmaytyagii/MoodFlix-Movie-Recommendation-System",
    demo: "https://mood-flix-movie-recommendation-syst.vercel.app",
    image: "moodflix.webp",
  },
  {
    title: "Amazon Clone",
    stack: "Next.js / TypeScript / Prisma / MongoDB / Stripe / NextAuth",
    description: "A full-stack e-commerce project. I contributed checkout, cart, catalog, and admin features. Orders persist before payment and advance when payment is confirmed.",
    repository: "https://github.com/tanmaytyagii/amazon-clone-nextjs",
    demo: "https://amazon-clone-nextjs-pi.vercel.app",
    image: "amazon.webp",
  },
  {
    title: "GlobalFX Pro",
    stack: "JavaScript / Chart.js / ECB–Frankfurter / Service Worker / PWA",
    description: "A currency analytics dashboard powered by ECB reference rates via Frankfurter. I worked on charts, historical volatility, and alerts that trigger once per threshold crossing.",
    repository: "https://github.com/tanmaytyagii/GlobalFX-Pro",
    demo: "https://global-fx-pro.vercel.app",
    image: "globalfx.webp",
  },
  {
    title: "Evalix AI",
    stack: "Python / FastAPI / Streamlit / Sentence Transformers / SQLite",
    description: "A team project for auditable résumé screening with a five-dimension scoring rubric. I built and styled the dashboard hero.",
    repository: "https://github.com/rohan1460/evalix-ai",
    image: "evalix.webp",
  },
];
