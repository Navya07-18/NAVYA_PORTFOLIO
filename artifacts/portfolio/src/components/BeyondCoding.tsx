import { motion } from "framer-motion";

const hobbies = [
  { text: "Dance", color: "from-pink-500 to-rose-500" },
  { text: "Learning German", color: "from-yellow-400 to-orange-500" },
  { text: "Exploring AI", color: "from-primary to-cyan-500" },
  { text: "Hackathons", color: "from-green-400 to-emerald-500" }
];

export function BeyondCoding() {
  return (
    <section className="py-32 relative">
      <div className="container mx-auto px-6 text-center max-w-4xl">
        <h2 className="text-4xl md:text-6xl font-display font-bold mb-16 text-gradient">
          Beyond Coding.
        </h2>
        <div className="flex flex-wrap justify-center gap-4 md:gap-8">
          {hobbies.map((hobby, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", delay: idx * 0.1 }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              className={`px-8 py-4 rounded-full bg-gradient-to-r ${hobby.color} text-white font-bold text-lg md:text-xl shadow-xl cursor-default`}
            >
              {hobby.text}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
