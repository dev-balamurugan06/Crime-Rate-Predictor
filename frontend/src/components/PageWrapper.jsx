import { motion } from "framer-motion";

const pageVariants = {
  initial: {
    opacity: 0,
    x: "100vw"
  },
  animate: {
    opacity: 1,
    x: 0
  },
  exit: {
    opacity: 0,
    x: "-100vw"
  }
};

function PageWrapper({ children }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.5 }}
      className="page"
    >
      {children}
    </motion.div>
  );
}

export default PageWrapper;
