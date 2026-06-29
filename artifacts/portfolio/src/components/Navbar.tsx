import { motion } from "framer-motion";

export function Navbar() {
  const links = ["About", "Skills", "Experience", "Projects", "Contact"];

  const scrollTo = (id: string) => {
    const element = document.getElementById(id.toLowerCase());
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-6 left-1/2 -translate-x-1/2 z-50 glass-panel rounded-full px-6 py-3 flex items-center justify-between gap-8"
    >
      <div className="font-display font-bold text-lg tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
        NM.
      </div>
      <div className="hidden md:flex items-center gap-6">
        {links.map((link) => (
          <button
            key={link}
            onClick={() => scrollTo(link)}
            className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors tracking-wide"
          >
            {link}
          </button>
        ))}
      </div>
    </motion.nav>
  );
}
