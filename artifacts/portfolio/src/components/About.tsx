import { motion } from "framer-motion";
import { Terminal, Brain, Sparkles } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold mb-12 text-gradient">
            Decoding The Future.
          </h2>

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                I am a third-year B.Tech AI student at Aurora University, graduating in 2027. My mission is simple: to build artificial intelligence that creates tangible, real-world impact.
              </p>
              <p>
                From architecting neural networks to crafting pixel-perfect frontend experiences, I operate at the intersection of complex data and human-centric design.
              </p>
              <p>
                When I'm not training models or squashing bugs, you'll find me dancing. It's where my creativity flows unconstrained, bleeding back into every line of code I write.
              </p>
            </div>

            <div className="grid gap-6">
              <div className="glass-panel p-6 rounded-2xl flex gap-4 items-start">
                <div className="p-3 bg-primary/10 text-primary rounded-xl">
                  <Brain className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-white">AI & ML Focus</h3>
                  <p className="text-muted-foreground text-sm">Specializing in Deep Learning, NLP, and building intelligent systems that scale.</p>
                </div>
              </div>
              
              <div className="glass-panel p-6 rounded-2xl flex gap-4 items-start">
                <div className="p-3 bg-secondary/10 text-secondary rounded-xl">
                  <Terminal className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-white">Frontend Dev</h3>
                  <p className="text-muted-foreground text-sm">Crafting immersive, high-performance web applications using modern React ecosystems.</p>
                </div>
              </div>

              <div className="glass-panel p-6 rounded-2xl flex gap-4 items-start">
                <div className="p-3 bg-accent/10 text-accent rounded-xl">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2 text-white">Creative Soul</h3>
                  <p className="text-muted-foreground text-sm">A passionate dancer and creator. I believe the best engineering requires artistic intuition.</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Decorative background elements */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/5 rounded-full blur-[120px] translate-x-1/3 pointer-events-none" />
    </section>
  );
}
