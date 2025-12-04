import { motion } from "framer-motion";

export default function PageSection({ children }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-4"
    >
      {children}
    </motion.section>
  );
}
