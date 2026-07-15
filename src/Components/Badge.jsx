import { motion } from "framer-motion";

export const Badge = ({ children, color = "sky" }) => {
    const colors = {
        sky: "border-sky-200 bg-sky-50 text-sky-700",
        emerald: "border-emerald-200 bg-emerald-50 text-emerald-700",
        rose: "border-rose-200 bg-rose-50 text-rose-700",
        amber: "border-amber-200 bg-amber-50 text-amber-700",
        purple: "border-purple-200 bg-purple-50 text-purple-700",
        gray: "border-gray-200 bg-gray-100 text-gray-700",
    };
    return (
        <motion.span
            whileHover={{ y: -2, scale: 1.03 }}
            className={`inline-flex items-center rounded-xl border px-3 py-1 text-xs font-semibold uppercase tracking-wider ${colors[color]}`}
        >
            {children}
        </motion.span>
    );
};