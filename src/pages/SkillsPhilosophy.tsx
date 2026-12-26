import { motion } from "framer-motion";
import FlowingMenu from "./FlowingMenu";

const skillCategories = [
  {
    link: "#",
    text: "Engineer",
    items: [
      { name: "TypeScript", url: "/images/skills/typescript.svg" },
      { name: "JavaScript", url: "/images/skills/javascript.svg" },
      { name: "React", url: "/images/skills/react.svg" },
      { name: "Next.js", url: "/images/skills/nextdotjs.svg" },
      { name: "Tailwind CSS", url: "/images/skills/tailwindcss.svg" },
      { name: "Node.js", url: "/images/skills/nodejs.svg" },
      { name: "Vite", url: "/images/skills/vitejs.svg" },
      { name: "Supabase", url: "/images/skills/supabase.svg" },
      { name: "PostgreSQL", url: "/images/skills/postgresql.svg" },
      { name: "MongoDB", url: "/images/skills/mongodb.svg" },
    ],
  },
  {
    link: "#",
    text: "Apply AI",
    items: [
      { name: "Python", url: "/images/skills/python.svg" },
      { name: "FastAPI", url: "/images/skills/fastapi.svg" },
      { name: "Ollama", url: "/images/skills/ollama.svg" },
      { name: "n8n", url: "/images/skills/n8n.svg" },
      { name: "Sentence Transformers", url: "/images/skills/huggingface.svg" },
      { name: "Streamlit", url: "/images/skills/streamlit.svg" },
    ],
  },
  {
    link: "#",
    text: "Foundations",
    items: [
      { name: "C++", url: "/images/skills/cplusplus.svg" },
      { name: "C", url: "/images/skills/c.svg" },
      { name: "HTML / CSS", url: "/images/skills/html5.svg" },
      { name: "Git", url: "/images/skills/git.svg" },
      { name: "Postman", url: "/images/skills/postman.svg" },
    ],
  },
];

const SkillsPhilosophy = () => {
  return (
    // Unified layout using justify-center on all breakpoints to keep elements seamlessly grouped
    <section className="min-h-screen bg-white text-black font-sans flex flex-col justify-center">
      <div className="w-full px-6 md:px-12 lg:px-16 pt-24 pb-12 md:pt-12 md:pb-12 bg-white z-10 md:flex-shrink-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-5 gap-y-8"
        >
          <div className="md:col-span-1">
            <h2 className="text-xs font-bold uppercase tracking-widest">Skills & Philosophy</h2>
          </div>
          <div className="md:col-span-4">
            <blockquote className="text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-black uppercase leading-tight">
              “Build end to end, measure what improves, and make AI answers traceable to their evidence.”
            </blockquote>
            <p className="mt-6">— Tanmay Tyagi</p>
          </div>
        </motion.div>
      </div>

      <div className="w-full border-t border-black relative overflow-hidden">
        <FlowingMenu
          items={skillCategories}
          speed={3}
          marqueeBgColor="#000000"
        />
      </div>
    </section>
  );
};

export default SkillsPhilosophy;