import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Interview Royale",
    desc: "AI-powered real-time hiring battle arena built during Build Beyond Limits V2 Hackathon. Features real-time interview battles, AI evaluation, and Valkey integration.",
    tech: ["React", "AI", "Valkey", "Dashboard"],
    featured: true
  },
  {
    title: "Navytics AI",
    desc: "AI-powered meeting intelligence dashboard. Features meeting analytics, AI insights, and cost simulator.",
    tech: ["React", "Charts", "AI"],
    featured: true
  },
  { title: "Sentiment Analysis", desc: "NLP-driven sentiment analysis model.", tech: ["Python", "NLP"], featured: false },
  { title: "Sign Language Recognition", desc: "Computer vision model for sign language.", tech: ["TensorFlow", "CV"], featured: false },
  { title: "Fraud Detection", desc: "Credit card fraud detection system.", tech: ["Scikit-learn", "ML"], featured: false },
  { title: "Hospital Management", desc: "Full-stack hospital management system.", tech: ["React", "PostgreSQL"], featured: false },
  { title: "AES File Encryption Tool", desc: "Secure encryption tool using advanced encryption standards.", tech: ["Cryptography", "Python"], featured: false }
];

export function Projects() {
  return (
    <section id="projects" className="py-32 relative">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-6xl font-display font-bold mb-16 text-gradient text-center">
          Architectures.
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((proj, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              data-cursor="card"
              className={`glass-panel p-8 rounded-2xl flex flex-col border ${proj.featured ? 'border-primary/50 shadow-[0_0_30px_rgba(0,212,255,0.15)] md:col-span-2 lg:col-span-2' : 'border-white/5'} relative group overflow-hidden`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <h3 className="text-2xl font-bold text-white mb-3">{proj.title}</h3>
              <p className="text-muted-foreground mb-6 flex-grow">{proj.desc}</p>
              <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                {proj.tech.map(t => (
                  <span key={t} className="text-xs font-mono text-primary bg-primary/10 px-2 py-1 rounded">
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                <a href="#" className="flex items-center gap-2 text-sm text-white hover:text-primary transition-colors">
                  <Github className="w-4 h-4" /> Code
                </a>
                <a href="#" className="flex items-center gap-2 text-sm text-white hover:text-secondary transition-colors">
                  <ExternalLink className="w-4 h-4" /> Demo
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
