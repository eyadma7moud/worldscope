import { NavLink } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <h1 className="text-2xl font-bold text-sky-600">
          World<span className="text-gray-900">Scope</span>
        </h1>

        <ul className="flex items-center gap-8 text-gray-700 font-medium">
          <li className="cursor-pointer transition ">
            {" "}
            <NavLink
              to="/"
              className={({ isActive }) =>
                `transition ${
                  isActive
                    ? "text-sky-600 font-semibold"
                    : "text-gray-700 hover:text-sky-600"
                }`
              }
            >
              Home
            </NavLink>
          </li>
          <li className="cursor-pointer transition ">
            <NavLink
              to="/countries"
              className={({ isActive }) =>
                `transition ${
                  isActive
                    ? "text-sky-600 font-semibold"
                    : "text-gray-700 hover:text-sky-600"
                }`
              }
            >
              {" "}
              Countries
            </NavLink>
          </li>
          <li className="cursor-pointer transition ">
            <NavLink
              to="/map"
              className={({ isActive }) =>
                `transition ${
                  isActive
                    ? "text-sky-600 font-semibold"
                    : "text-gray-700 hover:text-sky-600"
                }`
              }
            >
              {" "}
              Live Map
            </NavLink>
          </li>
          <li className="cursor-pointer transition ">
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `transition ${
                  isActive
                    ? "text-sky-600 font-semibold"
                    : "text-gray-700 hover:text-sky-600"
                }`
              }
            >
              {" "}
              Contact
            </NavLink>
          </li>
        </ul>
      </div>
    </nav>
  );
}
