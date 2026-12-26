import { motion } from "framer-motion";
import FlowingMenu from "./FlowingMenu";

const devicon = (name: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-original.svg`;

const skillCategories = [
  {
    link: "#",
    text: "Engineer",
    items: [
      { name: "TypeScript", url: devicon("typescript") },
      { name: "JavaScript", url: devicon("javascript") },
      { name: "React", url: devicon("react") },
      { name: "Next.js", url: "https://cdn.simpleicons.org/nextdotjs/ffffff" },
      { name: "Tailwind CSS", url: devicon("tailwindcss") },
      { name: "Node.js", url: devicon("nodejs") },
      { name: "Vite", url: devicon("vitejs") },
      { name: "Supabase", url: devicon("supabase") },
      { name: "PostgreSQL", url: devicon("postgresql") },
      { name: "MongoDB", url: devicon("mongodb") },
    ],
  },
  {
    link: "#",
    text: "Apply AI",
    items: [
      { name: "Python", url: devicon("python") },
      { name: "FastAPI", url: devicon("fastapi") },
      { name: "Ollama", url: "https://cdn.simpleicons.org/ollama/ffffff" },
      { name: "n8n", url: "https://cdn.simpleicons.org/n8n/EA4B71" },
      { name: "Sentence Transformers", url: "https://cdn.simpleicons.org/huggingface/FFD21E" },
      { name: "Streamlit", url: devicon("streamlit") },
    ],
  },
  {
    link: "#",
    text: "Foundations",
    items: [
      { name: "C++", url: devicon("cplusplus") },
      { name: "C", url: devicon("c") },
      { name: "HTML / CSS", url: devicon("html5") },
      { name: "Git", url: devicon("git") },
      { name: "Postman", url: devicon("postman") },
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