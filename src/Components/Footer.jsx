import { MapPin, Phone, Mail, Globe } from "lucide-react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export default function Footer() {
  return (
    <footer className="mt-20 bg-slate-950 text-slate-300">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-2 lg:grid-cols-4"
      >
        {/* Logo */}
        <motion.div variants={itemVariants}>
          <div className="mb-4 flex items-center gap-2">
            <Globe className="h-8 w-8 text-sky-500" />
            <h2 className="text-2xl font-bold text-white">
              World<span className="text-sky-500">Scope</span>
            </h2>
          </div>

          <p className="leading-7 text-slate-400">
            Discover countries, explore the Seven Wonders of the World,
            understand global economies, and navigate the world through one
            interactive platform.
          </p>
        </motion.div>

        {/* Address */}
        <motion.div variants={itemVariants}>
          <h3 className="mb-5 text-lg font-semibold text-white">Find Us</h3>

          <div className="flex items-start gap-3">
            <MapPin className="mt-1 h-5 w-5 text-sky-500" />
            <p>Cairo, Egypt</p>
          </div>
        </motion.div>

        {/* Contact */}
        <motion.div variants={itemVariants}>
          <h3 className="mb-5 text-lg font-semibold text-white">Contact</h3>

          <div className="mb-4 flex items-center gap-3">
            <Phone className="h-5 w-5 text-sky-500" />
            <span>123456xxxx</span>
          </div>

          <div className="flex items-center gap-3">
            <Mail className="h-5 w-5 text-sky-500" />
            <span>govindjangid17@gmail.com</span>
          </div>
        </motion.div>

        {/* Quick Links */}
        <motion.div variants={itemVariants}>
          <h3 className="mb-5 text-lg font-semibold text-white">Quick Links</h3>

          <ul className="space-y-3">
            <li>
              <motion.a
                whileHover={{ x: 4 }}
                href="/"
                className="inline-block transition-colors hover:text-sky-500"
              >
                Home
              </motion.a>
            </li>

            <li>
              <motion.a
                whileHover={{ x: 4 }}
                href="/countries"
                className="inline-block transition-colors hover:text-sky-500"
              >
                Countries
              </motion.a>
            </li>

            <li>
              <motion.a
                whileHover={{ x: 4 }}
                href="/map"
                className="inline-block transition-colors hover:text-sky-500"
              >
                Live Map
              </motion.a>
            </li>

            <li>
              <motion.a
                whileHover={{ x: 4 }}
                href="/contact"
                className="inline-block transition-colors hover:text-sky-500"
              >
                Contact
              </motion.a>
            </li>
          </ul>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="border-t border-slate-800"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-sm text-slate-400 md:flex-row">
          <p>Copyright © 2026. Built for explorers.</p>

          <p className="font-semibold text-sky-500">WorldScope</p>
        </div>
      </motion.div>
    </footer>
  );
}
