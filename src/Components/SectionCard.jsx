import { motion } from "framer-motion";

const blockVariants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeInOut" },
  },
};

export const SectionCard = ({
  icon: Icon,
  title,
  children,
  className = "",
}) => (
  <motion.div
    variants={blockVariants}
    className={`rounded-3xl border border-gray-200 bg-gray-50 p-5 sm:p-6 ${className}`}
  >
    <h3 className="mb-4 flex items-center gap-2.5 text-lg font-bold text-gray-900">
      {Icon && <Icon size={20} className="text-sky-600 shrink-0" />}
      {title}
    </h3>
    {children}
  </motion.div>
);
