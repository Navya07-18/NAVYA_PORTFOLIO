import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  { role: "Industrial Engineer Intern", company: "Ananth Technologies", date: "2026", logo: "/logos/ananth_logo.png" },
  { role: "AI Intern", company: "GenAILakes", date: "2025", logo: "/logos/genai_logo.png" },
  { role: "Python Intern", company: "CognoRise InfoTech", date: "2024", logo: "/logos/congnorise_logo.png" },
  { role: "Social Media Manager", company: "XverseMeta", date: "2024", logo: "/logos/xversemeta_logo.png" }
];

export function Experience() {
  return (
    <section id="experience" className="py-32 relative">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="text-4xl md:text-6xl font-display font-bold mb-16 text-gradient text-center">
          Trajectories.
        </h2>
        <div className="relative border-l border-primary/30 ml-4 md:ml-6 space-y-12">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative pl-8 md:pl-12"
            >
              <div className="absolute -left-[21px] top-1 w-10 h-10 bg-background border border-primary text-primary rounded-full flex items-center justify-center shadow-[0_0_15px_rgba(0,212,255,0.5)]">
                <Briefcase className="w-5 h-5" />
              </div>
              <div className="glass-panel p-6 rounded-2xl border border-white/5 hover:border-primary/50 transition-colors group">
                <div className="flex items-start gap-4">
                  {exp.logo && (
                    <img
                      src={exp.logo}
                      alt={`${exp.company} logo`}
                      className="w-12 h-12 object-contain rounded-lg bg-white/5 p-2"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  )}
                  <div className="flex-1">
                    <span className="text-primary font-mono text-sm mb-2 block">{exp.date}</span>
                    <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-primary transition-colors">{exp.role}</h3>
                    <p className="text-muted-foreground">{exp.company}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
