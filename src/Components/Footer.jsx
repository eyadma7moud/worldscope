import { MapPin, Phone, Mail, Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-20 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-2 lg:grid-cols-4">
        {/* Logo */}
        <div>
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
        </div>

        {/* Address */}
        <div>
          <h3 className="mb-5 text-lg font-semibold text-white">Find Us</h3>

          <div className="flex items-start gap-3">
            <MapPin className="mt-1 h-5 w-5 text-sky-500" />
            <p>Cairo, Egypt</p>
          </div>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-5 text-lg font-semibold text-white">Contact</h3>

          <div className="mb-4 flex items-center gap-3">
            <Phone className="h-5 w-5 text-sky-500" />
            <span>123456xxxx</span>
          </div>

          <div className="flex items-center gap-3">
            <Mail className="h-5 w-5 text-sky-500" />
            <span>govindjangid17@gmail.com</span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-5 text-lg font-semibold text-white">Quick Links</h3>

          <ul className="space-y-3">
            <li>
              <a href="/" className="transition hover:text-sky-500">
                Home
              </a>
            </li>

            <li>
              <a href="/countries" className="transition hover:text-sky-500">
                Countries
              </a>
            </li>

            <li>
              <a href="/map" className="transition hover:text-sky-500">
                Live Map
              </a>
            </li>

            <li>
              <a href="/contact" className="transition hover:text-sky-500">
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-sm text-slate-400 md:flex-row">
          <p>Copyright © 2026. Built for explorers.</p>

          <p className="font-semibold text-sky-500">WorldScope</p>
        </div>
      </div>
    </footer>
  );
}
