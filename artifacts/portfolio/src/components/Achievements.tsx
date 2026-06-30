import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { Trophy, Code2, Users, Star, Award } from "lucide-react";

const stats = [
  { label: "Internships", value: 4, icon: Users },
  { label: "Projects Built", value: 15, icon: Code2 },
  { label: "Hackathons", value: 5, icon: Trophy },
  { label: "Presentations", value: 2, icon: Star },
  { label: "Certifications", value: 5, icon: Award }
];

function Counter({ value }: { value: number }) {
  const [count, setCount] = useState(0);
  const nodeRef = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true);
      }
    });

    if (nodeRef.current) {
      observer.observe(nodeRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const end = value;
    const duration = 2000;
    const incrementTime = Math.max(duration / end, 20);

    const timer = setInterval(() => {
      start += 1;
      setCount(start);

      if (start >= end) {
        clearInterval(timer);
      }
    }, incrementTime);

    return () => {
      clearInterval(timer);
    };
  }, [inView, value]);

  return <span ref={nodeRef}>{count}</span>;
}

export function Achievements() {
  return (
    <section className="py-24 relative bg-black/50 border-y border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center group"
              >
                <div className="w-16 h-16 mx-auto mb-4 bg-background border border-primary/30 rounded-2xl flex items-center justify-center text-primary shadow-[0_0_15px_rgba(0,212,255,0.1)] group-hover:shadow-[0_0_25px_rgba(0,212,255,0.4)] transition-all">
                  <Icon className="w-8 h-8" />
                </div>

                <div className="text-4xl font-display font-bold text-white mb-2">
                  <Counter value={stat.value} />+
                </div>

                <div className="text-muted-foreground text-xs uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}