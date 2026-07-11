import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function WonderCard({ data, index, imagePosition = "left" }) {
  const { img, title, p1, p2, p3, p4, p5 } = data;

  const isImageLeft = imagePosition === "left";

  return (
    <div
      className={`group relative z-10 mx-auto max-w-4xl rounded-2xl bg-white shadow-lg transition-all duration-300 hover:shadow-2xl flex flex-col ${
        isImageLeft ? "lg:flex-row" : "lg:flex-row-reverse"
      }`}
    >
      <div className="overflow-hidden lg:w-1/2">
        <img
          src={img}
          alt={title}
          className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-110 lg:h-full"
        />
      </div>

      <div className="p-4 lg:w-1/2 flex flex-col justify-between">
        <div>
          <h3 className="mb-3 text-lg font-bold text-gray-900">{title}</h3>
          <div className="space-y-2 text-xs leading-5 text-gray-600">
            <p>{p1}</p>
            <p>{p2}</p>
            <p>{p3}</p>
            <p>{p4}</p>
            <p>{p5}</p>
          </div>
        </div>

        <Link
          to={`/wonder/${index}`}
          className="mt-4"
          onClick={() => {
            sessionStorage.setItem("homeScroll", window.scrollY);
          }}
        >
          <motion.button
            whileHover={{ scale: 1.02, x: 2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-full border cursor-pointer border-cyan-300 bg-cyan-400 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-cyan-500"
          >
            {title} <ArrowRight size={14} aria-hidden="true" />
          </motion.button>
        </Link>
      </div>
    </div>
  );
}
