import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="mx-auto flex min-h-[calc(100vh-80px)] max-w-7xl items-center justify-between gap-16 px-6 py-12">
      <div className="flex-1 max-w-xl">
        <p className="mb-3 uppercase tracking-[0.3em] font-semibold text-sky-600">
          Discover the World
        </p>

        <h1 className="mb-6 text-5xl font-extrabold leading-tight text-gray-900 md:text-6xl">
          Explore Every
          <span className="block text-sky-600">Country on Earth.</span>
        </h1>

        <p className="mb-8 text-lg leading-8 text-gray-600">
          Discover detailed information about every country, explore the Seven
          Wonders of the World, analyze the world's largest economies, and
          navigate an interactive live HD world map.
        </p>

        <Link
          to="countries"
          className="rounded-xl bg-sky-600 px-8 py-4 font-semibold text-white transition duration-300 hover:bg-sky-700"
        >
          Start Exploring
        </Link>

        <div className="mt-12 flex flex-wrap justify-center gap-8 lg:justify-start">
          <div>
            <h3 className="text-3xl font-bold text-sky-600">195+</h3>
            <p className="text-gray-500">Countries</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-sky-600">7</h3>
            <p className="text-gray-500">World Wonders</p>
          </div>

          <div>
            <h3 className="text-3xl font-bold text-sky-600">10</h3>
            <p className="text-gray-500">Top Economies</p>
          </div>
        </div>
      </div>

      <div className="flex flex-1 justify-center">
        <img
          src="/hero.png"
          alt="World"
          className="w-full max-w-lg object-contain"
        />
      </div>
    </section>
  );
}
