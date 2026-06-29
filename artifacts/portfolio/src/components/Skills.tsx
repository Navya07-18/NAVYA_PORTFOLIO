import { motion } from "framer-motion";

const skills = [
  "Python", "C", "SQL", "JavaScript", "HTML", "CSS", "React",
  "TensorFlow", "Scikit-learn", "Pandas", "NumPy", "Machine Learning",
  "Deep Learning", "Natural Language Processing", "DSA", "Linear Algebra",
  "Probability", "Git", "PostgreSQL"
];

export function Skills() {
  return (
    <section id="skills" className="py-32 relative">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-6xl font-display font-bold mb-16 text-center text-gradient">
          Neural Pathways.
        </h2>
        <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
          {skills.map((skill, index) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, type: "spring", stiffness: 100 }}
              whileHover={{ scale: 1.1, y: -5 }}
              className="px-6 py-3 glass-panel rounded-full text-white font-medium hover:shadow-[0_0_20px_rgba(0,212,255,0.4)] transition-all cursor-default border border-primary/20 bg-primary/5"
            >
              {skill}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
