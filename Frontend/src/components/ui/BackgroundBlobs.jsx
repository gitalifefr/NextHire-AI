import { motion } from "framer-motion";

const BackgroundBlobs = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">

      <motion.div
        animate={{
          x: [0, 80, 0],
          y: [0, 40, 0],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute left-[-120px] top-[-120px] h-96 w-96 rounded-full bg-blue-600/15 blur-[120px]"
      />

      <motion.div
        animate={{
          x: [0, -70, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-[-100px] top-40 h-[420px] w-[420px] rounded-full bg-indigo-500/15 blur-[140px]"
      />

      <motion.div
        animate={{
          x: [0, 60, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[-150px] left-1/3 h-[380px] w-[380px] rounded-full bg-cyan-500/10 blur-[120px]"
      />

    </div>
  );
};

export default BackgroundBlobs;