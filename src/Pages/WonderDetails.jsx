import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect } from "react";
import wondersData from "../API/wondersData.json";
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Compass,
  ExternalLink,
  Globe,
  Landmark,
  Info,
  Mountain,
  Star,
} from "lucide-react";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

export default function WonderDetails() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const { id } = useParams();
  const navigate = useNavigate();

  const wonder = wondersData[parseInt(id, 10)];

  if (!wonder) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-white text-gray-900">
        <h2 className="text-3xl font-bold">Wonder Not Found</h2>
      </div>
    );
  }

  const { img, title, p1, p2, p3, p4, p5, visit } = wonder;

  const country = title.includes("(")
    ? title.split("(")[1].replace(")", "")
    : "Global Heritage";

  const wonderName = title
    .replace(/^\d+\.\s*/, "")
    .split("(")[0]
    .trim();

  return (
    <>
      {" "}
      <Navbar />
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mx-auto max-w-7xl px-6 py-10"
      >
        <motion.button
          whileHover={{ scale: 1.03, x: -4 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => navigate("/")}
          className="mb-8 cursor-pointer inline-flex items-center gap-2 rounded-2xl border border-gray-200 bg-white px-5 py-3 font-medium text-sky-600 shadow-sm transition hover:border-sky-300 hover:bg-sky-50"
        >
          <ArrowLeft size={18} />
          Back
        </motion.button>

        <div className="relative overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-[0_20px_60px_rgba(0,0,0,.08)]">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(2,132,199,.06),transparent_65%)]" />

          {/* Hero Image */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="relative h-80 overflow-hidden md:h-[500px]"
          >
            <motion.img
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.5 }}
              src={img}
              alt={wonderName}
              className="h-full w-full object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

            <div className="absolute bottom-0 left-0 w-full p-8 md:p-12">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-sky-500/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-sky-200 backdrop-blur">
                <Star size={14} className="fill-sky-200" />
                New 7 Wonders
              </div>

              <h1 className="max-w-3xl text-4xl font-black leading-tight text-white md:text-6xl">
                {wonderName}
              </h1>

              <div className="mt-5 flex items-center gap-2 text-gray-200">
                <MapPin size={18} className="text-sky-300" />
                <span className="text-lg">{country}</span>
              </div>
            </div>
          </motion.div>

          <div className="grid gap-10 p-8 lg:grid-cols-3 lg:p-10">
            {/* Left Side */}
            <div className="space-y-10 lg:col-span-2">
              <section>
                <h2 className="mb-6 flex items-center gap-3 text-2xl font-bold text-gray-900">
                  <Info className="text-sky-600" />
                  Historical Context
                </h2>

                <div className="rounded-3xl border border-gray-200 bg-gray-50 p-7">
                  <p className="leading-8 text-gray-600">
                    Recognized as one of humanity's greatest achievements, this
                    landmark has inspired generations through its incredible
                    architecture, rich cultural heritage, and historical
                    importance. Millions of travelers visit every year to
                    witness its beauty and discover the stories behind its
                    construction.
                  </p>
                </div>
              </section>

              <section>
                <h2 className="mb-6 flex items-center gap-3 text-2xl font-bold text-gray-900">
                  <Landmark className="text-sky-600" />
                  Key Features & Facts
                </h2>

                <ul className="grid gap-5 md:grid-cols-2">
                  {" "}
                  {[p1, p2, p3, p4, p5].map((fact, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.08 }}
                      className="flex gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-5 transition hover:border-sky-300 hover:bg-sky-50"
                    >
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-100 ring-1 ring-sky-200">
                        {index === 0 ? (
                          <Globe className="text-sky-600" size={20} />
                        ) : index === 1 ? (
                          <Calendar className="text-sky-600" size={20} />
                        ) : index === 2 ? (
                          <Mountain className="text-sky-600" size={20} />
                        ) : (
                          <Compass className="text-sky-600" size={20} />
                        )}
                      </div>

                      <p className="leading-7 text-gray-600">{fact}</p>
                    </motion.li>
                  ))}
                </ul>
              </section>
            </div>

            {/* Right Side */}
            <div className="space-y-6">
              <div className="rounded-3xl border border-gray-200 bg-gray-50 p-6">
                <h3 className="mb-6 text-xl font-bold text-gray-900">
                  Quick Overview
                </h3>

                <div className="space-y-5">
                  <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                    <span className="text-gray-500">Location</span>
                    <span className="font-semibold text-sky-600">
                      {country}
                    </span>
                  </div>

                  <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                    <span className="text-gray-500">Category</span>
                    <span className="text-gray-900">Historical Monument</span>
                  </div>

                  <div className="flex items-center justify-between border-b border-gray-200 pb-3">
                    <span className="text-gray-500">Recognition</span>
                    <span className="text-gray-900">New 7 Wonders</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Status</span>
                    <span className="font-semibold text-sky-600">
                      UNESCO Site
                    </span>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl border border-gray-200 bg-gray-50 p-6">
                <h3 className="mb-4 text-xl font-bold text-gray-900">
                  Learn More
                </h3>

                <p className="mb-6 leading-7 text-gray-600">
                  Read more about this world wonder, its fascinating history,
                  architecture, and cultural significance on Wikipedia.
                </p>

                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href={visit}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-sky-600 px-6 py-3 font-semibold text-white transition hover:bg-sky-700"
                >
                  Read Wikipedia
                  <ExternalLink
                    size={18}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </motion.a>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
      <Footer />
    </>
  );
}
