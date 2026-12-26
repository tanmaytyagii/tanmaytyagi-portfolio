import { useEffect, useRef, useState, type ReactNode } from "react";
import { profile } from "@/lib/portfolio";
import { projects } from "@/lib/projects";

const MagicBento = () => {
  return (
    <section className="w-full bg-black text-white py-32">
      <div className="mx-auto max-w-7xl px-6">

        {/* Section Header */}
        <div className="mb-24">
          <h2 className="font-sans text-xs font-bold uppercase tracking-[0.2em]">
            More About Me
          </h2>
        </div>

        {/* Strict Swiss Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-24 gap-y-40">

          <SwissItem
            value={projects.length}
            label="Featured Projects"
            description={
              <>
                Explore my work above or find me on{" "}
                <a className="underline" href={profile.codolio}>Codolio</a>,{" "}
                <a className="underline" href="https://leetcode.com/u/tanmayytyagii/">LeetCode</a>,{" "}
                <a className="underline" href="https://www.codechef.com/users/tanmaytyagii">CodeChef</a>,{" "}
                <a className="underline" href={profile.github}>GitHub</a>, and{" "}
                <a className="underline" href={profile.x}>X</a>.
              </>
            }
          />

          <SwissItem
            value={9}
            label="Months Across Internships"
            description="Built Ocasio and shipped unit-tested features at Sopra Steria. At Grafo Software, I deployed n8n workflows that integrate REST APIs and two LLM providers."
          />

          <SwissItem
            value={3}
            label="Certifications"
            description="Accelerated Computing in CUDA C and C++ (NVIDIA DLI), Operating Systems and You (Google), and Introduction to Generative AI (Google Cloud)."
          />

          <SwissItem
            value={1}
            label="IEEE Publication"
            description={
              <>
                <a
                  className="block text-white underline underline-offset-4"
                  href="https://ieeexplore.ieee.org/document/11801337"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Evidence-Grounded Healthcare AI: Evaluating RAG and LLM Architectures
                </a>
                <span className="my-3 block">Published in IEEE Xplore · iSmartComp 2026</span>
                As first author, I led a four-person team, handled backend and AI integration, and reviewed 15 papers.
                <span className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
                  <a
                    className="underline underline-offset-4 hover:text-white"
                    href="https://orcid.org/0009-0004-9929-4025"
                    target="_blank"
                    rel="me noopener noreferrer"
                  >
                    ORCID iD 0009-0004-9929-4025
                  </a>
                  <a
                    className="underline underline-offset-4 hover:text-white"
                    href="https://github.com/tanmaytyagii/RAG-vs-LLM-Healthcare-Research"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Research code on GitHub
                  </a>
                </span>
              </>
            }
          />

        </div>
      </div>
    </section>
  );
};

interface SwissItemProps {
  value: number;
  suffix?: string;
  label: string;
  description: ReactNode;
}

const SwissItem = ({ value, suffix, label, description }: SwissItemProps) => {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          animate();
        }
      },
      { threshold: 0.4 } // Swiss: intentional visibility
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const animate = () => {
    const duration = 1200;
    const startTime = performance.now();

    const update = (time: number) => {
      const progress = Math.min((time - startTime) / duration, 1);
      setCount(Math.floor(progress * value));

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    };

    requestAnimationFrame(update);
  };

  return (
    <div ref={ref} className="flex flex-col items-start">

      {/* Label */}
      <span className="mb-4 font-sans text-[11px] font-bold uppercase tracking-[0.25em] text-white">
        {label}
      </span>

      {/* Number */}
      <h3 className="mb-6 font-sans text-8xl md:text-9xl font-bold tracking-tight leading-none">
        {count.toLocaleString()}
        {suffix}
      </h3>

      {/* Description */}
      <p className="max-w-sm font-sans text-base leading-6 text-white/65">
        {description}
      </p>
    </div>
  );
};

export default MagicBento;
