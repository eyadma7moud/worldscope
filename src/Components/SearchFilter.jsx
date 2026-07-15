import { ArrowDownAZ, ArrowUpAZ, Search, Map, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";

export const SearchFilter = (props) => {

    const { search, setSearch, filter, setFilter, countries, setCountries } = props;

    const [localSearch, setLocalSearch] = useState(search);
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target))
                setIsDropdownOpen(false);
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            setSearch(localSearch);
        }, 600);
        return () => clearTimeout(timer);
    }, [localSearch, setSearch]);

    const handleInputChange = (e) => {
        e.preventDefault();
        setLocalSearch(e.target.value);
    }

    // const handleselectChange = (e) => {
    //     e.preventDefault();
    //     setFilter(e.target.value);

    // }

    const sortCountries = (value) => {
        const sortCountry = [...countries].sort((a, b) => {
            return value === "asc" ? a.name.common.localeCompare(b.name.common) :
                b.name.common.localeCompare(a.name.common);
        });
        setCountries(sortCountry);
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            setSearch(localSearch);
        }, 600);
        return () => clearTimeout(timer);
    }, [localSearch]);


    return <motion.section
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-20 mb-10 grid gap-6 rounded-3xl border border-gray-200 bg-white p-5 shadow-md md:grid-cols-[1fr_auto] md:items-center"
    >
        <div className="relative group">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-sky-600/70" />
            <input type="text"
                name="search"
                placeholder="Search country by name..."
                value={localSearch}
                onChange={handleInputChange}
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm text-gray-800 outline-none transition-all placeholder:text-gray-400 hover:border-gray-300 focus:border-sky-400 focus:bg-white "
            />
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
            <div className="flex gap-2 rounded-2xl border border-gray-200 p-1 bg-gray-50">
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center gap-1.5 rounded-2xl border border-sky-200 bg-sky-50 px-4 py-2.5 text-sm font-medium text-sky-700 transition-colors hover:bg-sky-100 hover:text-sky-800"
                    onClick={() => sortCountries("asc")}
                >
                    <ArrowUpAZ size={16} /> A-Z
                </motion.button>
                <div className="w-px bg-gray-200 my-1" />
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-flex items-center gap-1.5 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-sm font-medium text-rose-600 transition-colors hover:bg-rose-100 hover:text-rose-700"
                    onClick={() => sortCountries("des")}
                >
                    <ArrowDownAZ size={16} /> Z-A
                </motion.button>
            </div>

            <div className="relative group" ref={dropdownRef}>
                <div className="absolute inset-x-0 -bottom-px h-px w-full bg-gradient-to-r from-transparent via-sky-400 to-transparent opacity-0 transition-opacity duration-500 group-focus-within:opacity-100" />
                <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="flex w-44 items-center justify-between rounded-2xl border border-gray-200 bg-gray-50 py-2.5 pl-3 pr-3 text-sm font-medium text-gray-700 outline-none transition-all hover:border-gray-300 focus:border-sky-400 focus:bg-white cursor-pointer"
                >
                    <div className="flex items-center gap-2">
                        <Map size={16} className="text-sky-600/70" />
                        <span>{filter === "all" ? "All Regions" : filter}</span>
                    </div>
                    <ChevronDown
                        size={16}
                        className={`text-sky-600/70 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`}
                    />
                </button>

                <motion.div
                    initial="hidden"
                    animate={isDropdownOpen ? "visible" : "hidden"}
                    variants={{
                        hidden: { opacity: 0, y: -10, scale: 0.95, pointerEvents: "none" },
                        visible: { opacity: 1, y: 0, scale: 1, pointerEvents: "auto", transition: { duration: 0.2 } },
                    }}
                    className="absolute right-0 top-full z-50 mt-2 w-full overflow-hidden rounded-2xl border border-gray-200 bg-white p-1 shadow-[0_10px_25px_rgba(0,0,0,0.12)] space-y-1"
                >
                    {[
                        { label: "All Regions", value: "all" },
                        { label: "Africa", value: "Africa" },
                        { label: "Americas", value: "Americas" },
                        { label: "Asia", value: "Asia" },
                        { label: "Europe", value: "Europe" },
                        { label: "Oceania", value: "Oceania" },
                    ].map((option) => (
                        <button
                            key={option.value}
                            onClick={() => {
                                setFilter(option.value);
                                setIsDropdownOpen(false);
                            }}
                            className={`block w-full px-4 py-2.5 text-left text-sm transition-colors rounded-2xl ${filter === option.value
                                    ? "bg-sky-100 text-sky-700 font-medium"
                                    : "text-gray-600 hover:bg-gray-50 hover:text-sky-700"
                                }`}
                        >
                            {option.label}
                        </button>
                    ))}
                </motion.div>
            </div>
        </div>

    </motion.section>
}