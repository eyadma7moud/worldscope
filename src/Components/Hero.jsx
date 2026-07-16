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
    <section className="mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl flex-col-reverse items-center justify-center gap-10 px-6 py-12 text-center md:flex-row md:justify-between md:gap-16 md:py-0 md:text-left">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="max-w-xl flex-1"
      >
        <motion.p
          variants={itemVariants}
          className="mb-3 text-xs uppercase tracking-[0.3em] font-semibold text-sky-600 sm:text-sm"
        >
          Discover the World
        </motion.p>

        <motion.h1
          variants={itemVariants}
          className="mb-6 text-4xl font-extrabold leading-tight text-gray-900 sm:text-5xl md:text-6xl"
        >
          Explore Every
          <span className="block text-sky-600">Country on Earth.</span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="mb-8 text-base leading-7 text-gray-600 sm:text-lg sm:leading-8"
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
              className="inline-block rounded-xl bg-sky-600 px-6 py-3.5 font-semibold text-white transition-colors duration-300 hover:bg-sky-700 sm:px-8 sm:py-4"
            >
              Start Exploring
            </motion.span>
          </Link>
        </motion.div>

        <motion.div
          variants={containerVariants}
          className="mt-10 flex flex-wrap justify-center gap-8 md:mt-12 md:justify-start"
        >
          <motion.div variants={statVariants}>
            <h3 className="text-2xl font-bold text-sky-600 sm:text-3xl">
              195+
            </h3>
            <p className="text-sm text-gray-500 sm:text-base">Countries</p>
          </motion.div>

          <motion.div variants={statVariants}>
            <h3 className="text-2xl font-bold text-sky-600 sm:text-3xl">7</h3>
            <p className="text-sm text-gray-500 sm:text-base">World Wonders</p>
          </motion.div>

          <motion.div variants={statVariants}>
            <h3 className="text-2xl font-bold text-sky-600 sm:text-3xl">10</h3>
            <p className="text-sm text-gray-500 sm:text-base">Top Economies</p>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        className="flex flex-1 justify-center md:flex-none"
      >
        <motion.img
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          src="/hero.png"
          alt="World"
          className="w-full max-w-[240px] object-contain sm:max-w-sm md:max-w-lg"
        />
      </motion.div>
    </section>
  );
}
