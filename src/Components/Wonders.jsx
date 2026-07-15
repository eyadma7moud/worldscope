import wondersData from "../API/wondersData.json";
import { Landmark } from "lucide-react";
import { motion } from "framer-motion";
import  WonderCard  from "./WonderCard";
import { useRef, useState, useEffect } from "react";

const Wonderspage = () => {
  const containerRef = useRef(null);
  const lastCardRef = useRef(null);
  const [lastCardHeight, setLastCardHeight] = useState(0);

  useEffect(() => {
    if (!lastCardRef.current) return;
    const observer = new ResizeObserver((entries) => {
      setLastCardHeight(entries[0].target.offsetHeight);
    });
    observer.observe(lastCardRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="my-10 flex items-center flex-col text-center justify-center gap-4 font-display text-2xl font-bold text-cyan-300 sm:text-4xl"
      >
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.6, ease: "backOut", delay: 0.15 }}
        >
          <Landmark className="text-cyan-300" size={50} />
        </motion.div>
        The Seven Wonders of
        the World
      </motion.h2>

      <div ref={containerRef} className="relative mx-auto mt-16 max-w-7xl">
        {/* Timeline Center Line */}
        <motion.div
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0 }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
          style={{
            bottom: `${lastCardHeight > 42 ? lastCardHeight - 42 : 0}px`,
            transformOrigin: "top",
          }}
          className="absolute md:block hidden left-[17px] top-[42px] z-0 w-0.5 -translate-x-1/2 bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)] md:left-1/2"
        />
        <div className="space-y-16 md:space-y-24 w-full">
          {wondersData.map((data, index) => {
            const isEven = index % 2 === 0;
            const isLast = index === wondersData.length - 1;
            return (
              <motion.div
                key={data.title}
                ref={isLast ? lastCardRef : null}
                initial={{ opacity: 0, x: isEven ? 60 : -60, y: 20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className={`relative flex items-start w-full ${isEven ? "md:flex-row-reverse" : "md:flex-row"}`}
              >
                {/* Timeline Dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, ease: "backOut", delay: 0.35 }}
                  className="absolute md:block hidden left-[17px] top-8 z-10 h-5 w-5 -translate-x-1/2 rounded-full border-4 border-slate-950 bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.6)] md:left-1/2"
                />

                {/* horizontal line */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, ease: "easeOut", delay: 0.5 }}
                  style={{
                    transformOrigin: isEven ? "right" : "left",
                  }}
                  className={`hidden absolute top-10 w-[10%] h-0.5 bg-cyan-400 md:block ${isEven ? "right-[50%] md:right-[50%]" : "left-[50%] md:left-[50%]"}`}
                />

                {/* Empty space */}
                <div className="hidden w-1/2 md:block" />

                {/* Card Container */}
                <div
                  className={`w-full md:w-1/2 md:pl-0 ${isEven ? "md:pr-12 lg:pr-14" : "md:pl-12 lg:pl-14"}`}
                >
                  <WonderCard
                    data={data}
                    index={index}
                    imagePosition={isEven ? "left" : "right"}
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Wonderspage;