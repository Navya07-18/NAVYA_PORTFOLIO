import { motion } from "framer-motion";
import { Trophy } from "lucide-react";

const hackathons = [
  { name: "Build Beyond Limits V2", desc: "Developed Interview Royale under intense time constraints." },
  { name: "Valkey Hackathon", desc: "Integrated caching solutions for real-time applications." },
  { name: "React Hyderabad", desc: "Collaborated to build performant frontend solutions." }
];

export function Hackathons() {
  return (
    <section id="hackathons" className="py-32 relative">
      <div className="container mx-auto px-6 max-w-5xl">
        <h2 className="text-4xl md:text-6xl font-display font-bold mb-16 text-gradient text-center">
          Hackathons.
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {hackathons.map((hack, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              whileHover={{ y: -10 }}
              className="glass-panel p-8 rounded-2xl text-center border border-white/5 hover:border-accent/50 group"
            >
              <div className="w-16 h-16 mx-auto bg-accent/10 text-accent rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Trophy className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{hack.name}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{hack.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
