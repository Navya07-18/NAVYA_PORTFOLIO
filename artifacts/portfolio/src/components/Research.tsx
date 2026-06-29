import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";

export function Research() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background pointer-events-none" />
      
      <div className="container mx-auto px-6 max-w-4xl relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel p-12 rounded-3xl border border-primary/30"
        >
          <div className="w-16 h-16 mx-auto bg-primary/20 text-primary rounded-2xl flex items-center justify-center mb-6">
            <BookOpen className="w-8 h-8" />
          </div>
          <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
            Research Spotlight
          </h2>
          <p className="text-xl md:text-2xl text-gradient font-light mb-6">
            "Matrix Multiplication in Image Processing"
          </p>
          <p className="text-muted-foreground uppercase tracking-widest text-sm">
            Presented at ICASEM 2024
          </p>
        </motion.div>
      </div>
    </section>
  );
}
