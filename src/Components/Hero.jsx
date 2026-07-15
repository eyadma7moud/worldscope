import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const statVariants = {
  hidden: { opacity: 0, y: 16, scale: 0.9 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "backOut" },
  },
};

export default function Hero() {
  return (
    <section className="mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl items-center justify-between gap-16 px-6 py-12">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="flex-1 max-w-xl"
      >
        <motion.p
          variants={itemVariants}
          className="mb-3 uppercase tracking-[0.3em] font-semibold text-sky-600"
        >
          Discover the World
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="mb-6 text-5xl font-extrabold leading-tight text-gray-900 md:text-6xl"
        >
          Explore Every
          <span className="block text-sky-600">Country on Earth.</span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mb-8 text-lg leading-8 text-gray-600"
        >
          Discover detailed information about every country, explore the Seven
          Wonders of the World, analyze the world's largest economies, and
          navigate an interactive live HD world map.
        </motion.p>

        <motion.div variants={itemVariants}>
          <Link to="countries">
            <motion.span
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="inline-block rounded-xl bg-sky-600 px-8 py-4 font-semibold text-white transition-colors duration-300 hover:bg-sky-700"
            >
              Start Exploring
            </motion.span>
          </Link>
        </motion.div>

        <motion.div
          variants={containerVariants}
          className="mt-12 flex flex-wrap justify-center gap-8 lg:justify-start"
        >
          <motion.div variants={statVariants}>
            <h3 className="text-3xl font-bold text-sky-600">195+</h3>
            <p className="text-gray-500">Countries</p>
          </motion.div>

          <motion.div variants={statVariants}>
            <h3 className="text-3xl font-bold text-sky-600">7</h3>
            <p className="text-gray-500">World Wonders</p>
          </motion.div>

          <motion.div variants={statVariants}>
            <h3 className="text-3xl font-bold text-sky-600">10</h3>
            <p className="text-gray-500">Top Economies</p>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 60, scale: 0.9 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        className="flex flex-1 justify-center"
      >
        <motion.img
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          src="/hero.png"
          alt="World"
          className="w-full max-w-lg object-contain"
        />
      </motion.div>
    </section>
  );
}
