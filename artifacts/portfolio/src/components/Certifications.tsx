import { motion } from "framer-motion";
import { Award } from "lucide-react";

const certs = [
  "Neo4j",
  "Kafka",
  "Microsoft LLM",
  "Cyber Security Bootcamp",
  "Tableau Basics"
];

export function Certifications() {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-6 max-w-5xl">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-12 text-gradient text-center">
          Verifications.
        </h2>
        <div className="flex flex-wrap justify-center gap-6">
          {certs.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass-panel px-6 py-4 rounded-xl flex items-center gap-4 border border-white/10 hover:border-secondary/50"
            >
              <div className="p-2 bg-secondary/20 text-secondary rounded-lg">
                <Award className="w-5 h-5" />
              </div>
              <span className="text-white font-medium">{cert}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
