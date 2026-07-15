import { NavLink, useParams } from "react-router-dom";
import { getCountryIndData } from "../API/postApi";
import {
  ArrowLeft,
  //   Volume2,
  Globe,
  Users,
  Languages,
  Clock,
  Hash,
  Car,
  Mail,
  Flag,
  Map,
  ExternalLink,
  Coins,
  Earth,
  Navigation,
  Signpost,
  BookOpen,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useEffect, useState, useTransition } from "react";
import { motion } from "framer-motion";
import { CountryDetailsSkeleton } from "./Skeletons.jsx";
import { SectionCard } from "./SectionCard.jsx";
import { DetailRow } from "./DetailRow.jsx";
import { Badge } from "./Badge.jsx";
import { generatePagination } from "../utils/generatePagination.js";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";

const MotionNavLink = motion(NavLink);

const pageVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const blockVariants = {
  hidden: { opacity: 0, y: 18, filter: "blur(5px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export const CountryDetails = () => {
  const { id } = useParams(); // ده هيجيبلك name.common اللي بعته في الرابط
  const [isPending, startTrasition] = useTransition();
  const [country, setCountry] = useState(null);
  const [translationPage, setTranslationPage] = useState(0);
  const TRANSLATIONS_PER_PAGE = 9;
  // console.log(country)

  useEffect(() => {
    startTrasition(async () => {
      const res = await getCountryIndData(id);
      if (res.status === 200) {
        setCountry(res.data[0]);
      }
    });
  }, [id]);

  if (isPending) return <CountryDetailsSkeleton />;

  if (!country) return null;

  const nativeNameEntries = country?.name?.nativeName
    ? Object.entries(country.name.nativeName)
    : [];

  const currencyEntries = country?.currencies
    ? Object.entries(country.currencies)
    : [];

  const languageEntries = country?.languages
    ? Object.entries(country.languages)
    : [];

  const translationEntries = country?.translations
    ? Object.entries(country.translations)
    : [];

  const borders = country?.borders || [];

  const idd = country?.idd?.root
    ? country.idd.suffixes?.length
      ? country.idd.suffixes.map((s) => `${country.idd.root}${s}`).join(", ")
      : country.idd.root
    : "N/A";

  const coords = country?.latlng
    ? `${country.latlng[0]}°, ${country.latlng[1]}°`
    : "N/A";
  const capitalCoords = country?.capitalInfo?.latlng
    ? `${country.capitalInfo.latlng[0]}°, ${country.capitalInfo.latlng[1]}°`
    : "N/A";

  const carSigns = country?.car?.signs?.join(", ") || "N/A";
  // const altSpellings = country?.altSpellings?.join(", ") || "N/A";

  const giniEntries = country?.gini ? Object.entries(country.gini) : [];
  const latestGiniEntry = giniEntries.length
    ? giniEntries[giniEntries.length - 1]
    : null;
  const giniText = latestGiniEntry
    ? `${latestGiniEntry[1]} (${latestGiniEntry[0]})`
    : "N/A";

  const postalFormat = country?.postalCode?.format || "N/A";
  const postalRegex = country?.postalCode?.regex || "N/A";

  const LANG_CODE_MAP = {
    ara: "Arabic",
    bre: "Breton",
    ces: "Czech",
    cym: "Welsh",
    deu: "German",
    est: "Estonian",
    fin: "Finnish",
    fra: "French",
    hrv: "Croatian",
    hun: "Hungarian",
    ind: "Indonesian",
    ita: "Italian",
    jpn: "Japanese",
    kor: "Korean",
    nld: "Dutch",
    per: "Persian",
    pol: "Polish",
    por: "Portuguese",
    rus: "Russian",
    slk: "Slovak",
    spa: "Spanish",
    srp: "Serbian",
    swe: "Swedish",
    tur: "Turkish",
    urd: "Urdu",
    zho: "Chinese",
  };

  return (
    <>
      <Navbar />
      <section className="mx-auto max-w-7xl px-0 py-0 sm:px-6 lg:px-8 sm:py-10">
        <motion.article
          variants={pageVariants}
          initial="hidden"
          animate="show"
          className="relative min-h-[100dvh] overflow-hidden bg-white p-0 sm:min-h-0 sm:rounded-3xl sm:bg-transparent"
        >
          <MotionNavLink
            to="/countries"
            variants={blockVariants}
            whileHover={{ scale: 1.03, x: -2 }}
            whileTap={{ scale: 0.97 }}
            className="z-50 inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-sky-600 shadow-sm transition-colors hover:bg-sky-50 ml-1 my-4"
          >
            <ArrowLeft size={18} />
            Go Back
          </MotionNavLink>
          <div className="relative h-full min-h-[100dvh] w-full border-0 border-gray-200 sm:min-h-0 sm:rounded-3xl sm:border sm:bg-white">
            <motion.div
              variants={blockVariants}
              className="relative overflow-hidden bg-gradient-to-br from-sky-50 via-white to-sky-50 px-4 pb-8 pt-16 sm:px-8 sm:pt-8 sm:pb-10 sm:rounded-t-2xl"
            >
              <div className="grid gap-6 sm:gap-8 lg:grid-cols-[auto_1fr] lg:items-center">
                {/* Flag + Coat of Arms */}
                <motion.div
                  variants={blockVariants}
                  className="flex flex-col items-center gap-4 lg:items-start"
                >
                  <motion.img
                    src={
                      country.flags?.svg ||
                      country.flags?.png ||
                      "https://placehold.co/320x176/e0f2fe/0284c7?text=No+Flag"
                    }
                    alt={country.flags?.alt || country.name?.official}
                    className="w-full max-w-xs rounded-3xl border border-gray-200 object-cover shadow-xl sm:max-w-sm"
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.35 }}
                  />
                  {country.coatOfArms?.svg && (
                    <div className="flex items-center gap-4 rounded-3xl border border-gray-200 bg-gray-50 px-5 py-3">
                      <motion.img
                        src={country.coatOfArms.svg}
                        alt="Coat of Arms"
                        className="h-24 object-contain drop-shadow-[0_8px_12px_rgba(0,0,0,0.15)]"
                        animate={{ y: [0, -3, 0] }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      />
                      <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                        Coat of Arms
                      </span>
                    </div>
                  )}
                </motion.div>

                {/* Name + Badges */}
                <motion.div variants={blockVariants} className="space-y-4">
                  <div className="flex items-center gap-3">
                    {country.flag && (
                      <span className="text-5xl sm:text-6xl">
                        {country.flag}
                      </span>
                    )}
                    <div>
                      <h1 className="font-display text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
                        {country.name?.official}
                      </h1>
                      <p className="mt-1 text-lg text-sky-600">
                        {country.name?.common}
                      </p>
                    </div>
                  </div>

                  {/* Native Names */}
                  {nativeNameEntries.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {nativeNameEntries.map(([code, nameObj]) => (
                        <span
                          key={code}
                          className="rounded-xl bg-gray-50 px-3 py-1.5 text-sm text-gray-600 border border-gray-200"
                        >
                          <span className="font-semibold text-sky-600 uppercase text-xs mr-2">
                            {code}
                          </span>
                          {nameObj.official}
                          {nameObj.common !== nameObj.official && (
                            <span className="text-gray-400 ml-1">
                              ({nameObj.common})
                            </span>
                          )}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Status Badges */}
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge color={country.independent ? "emerald" : "rose"}>
                      {country.independent
                        ? "Independent"
                        : "Dependent Territory"}
                    </Badge>
                    {country.unMember && <Badge color="sky">UN Member</Badge>}
                    {country.landlocked && (
                      <Badge color="amber">Landlocked</Badge>
                    )}
                    <Badge color="gray">
                      {country.cca2} / {country.cca3}
                    </Badge>
                    {country.ccn3 && (
                      <Badge color="gray">CCN3: {country.ccn3}</Badge>
                    )}
                    {country.cioc && (
                      <Badge color="purple">CIOC: {country.cioc}</Badge>
                    )}
                    {country.fifa && (
                      <Badge color="purple">FIFA: {country.fifa}</Badge>
                    )}
                    {country.status && (
                      <Badge color="gray">{country.status}</Badge>
                    )}
                  </div>

                  {/* Map Links */}
                  <div className="flex flex-wrap gap-3 pt-2">
                    {country.maps?.googleMaps && (
                      <motion.a
                        href={country.maps.googleMaps}
                        target="_blank"
                        rel="noreferrer"
                        whileHover={{ y: -3, scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex items-center gap-2 rounded-2xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-sky-600 shadow-sm transition hover:bg-sky-50"
                      >
                        <Map size={16} /> Google Maps <ExternalLink size={12} />
                      </motion.a>
                    )}
                    {country.maps?.openStreetMaps && (
                      <motion.a
                        href={country.maps.openStreetMaps}
                        target="_blank"
                        rel="noreferrer"
                        whileHover={{ y: -3, scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="inline-flex items-center gap-2 rounded-2xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-emerald-600 shadow-sm transition hover:bg-emerald-50"
                      >
                        <Map size={16} /> OpenStreetMap{" "}
                        <ExternalLink size={12} />
                      </motion.a>
                    )}
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Content Sections*/}
            <div className="space-y-5 p-4 sm:p-6 lg:p-8">
              {/* Geography & Location */}
              <motion.div variants={blockVariants}>
                <SectionCard icon={Globe} title="Geography & Location">
                  <div className="grid gap-0 sm:grid-cols-2">
                    <DetailRow label="Region" value={country.region} />
                    <DetailRow label="Sub Region" value={country.subregion} />
                    <DetailRow
                      label="Continents"
                      value={country.continents?.join(", ")}
                    />
                    <DetailRow
                      label="Capital"
                      value={country.capital?.join(", ")}
                    />
                    <DetailRow
                      label="Capital Coordinates"
                      value={capitalCoords}
                    />
                    <DetailRow label="Country Coordinates" value={coords} />
                    <DetailRow
                      label="Area"
                      value={
                        country.area
                          ? `${country.area.toLocaleString()} km²`
                          : "N/A"
                      }
                    />
                    <DetailRow
                      label="Landlocked"
                      value={country.landlocked ? "Yes" : "No"}
                    />
                  </div>
                </SectionCard>
              </motion.div>

              {/* Population & Demographics*/}
              <motion.div variants={blockVariants}>
                <SectionCard icon={Users} title="Population & Demographics">
                  <div className="grid gap-0 sm:grid-cols-2">
                    <DetailRow
                      label="Population"
                      value={country.population?.toLocaleString()}
                    />
                    <DetailRow label="Gini Index" value={giniText} />
                    {country.demonyms &&
                      Object.entries(country.demonyms).map(
                        ([langCode, dem]) => (
                          <DetailRow
                            key={langCode}
                            label={`Demonym (${langCode.toUpperCase()})`}
                            value={`♂ ${dem.m} / ♀ ${dem.f}`}
                          />
                        ),
                      )}
                  </div>
                </SectionCard>
              </motion.div>

              {/*Languages & Audio */}
              <motion.div variants={blockVariants}>
                <SectionCard icon={Languages} title="Languages">
                  <div className="grid gap-0 sm:grid-cols-2 mb-4">
                    {languageEntries.map(([code, name]) => (
                      <DetailRow
                        key={code}
                        label={code.toUpperCase()}
                        value={name}
                      />
                    ))}
                  </div>
                </SectionCard>
              </motion.div>

              {/*Currencies */}
              <motion.div variants={blockVariants}>
                <SectionCard icon={Coins} title="Currencies">
                  {currencyEntries.length > 0 ? (
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {currencyEntries.map(([code, cur]) => (
                        <div
                          key={code}
                          className="flex items-center gap-3 rounded-3xl border border-gray-200 bg-gray-50 p-4"
                        >
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-100 text-lg font-bold text-sky-600 shrink-0">
                            {cur.symbol || code[0]}
                          </span>
                          <div>
                            <p className="text-sm font-semibold text-gray-900">
                              {cur.name}
                            </p>
                            <p className="text-xs text-gray-500 font-mono">
                              {code}
                              {cur.symbol ? ` · ${cur.symbol}` : ""}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500">
                      No currency data available.
                    </p>
                  )}
                </SectionCard>
              </motion.div>

              {/* Codes & Identifiers */}
              <motion.div variants={blockVariants}>
                <SectionCard icon={Hash} title="Codes & Identifiers">
                  <div className="grid gap-0 sm:grid-cols-2 lg:grid-cols-3">
                    <DetailRow
                      label="CCA2 (ISO 3166‑1 α2)"
                      value={country.cca2}
                      mono
                    />
                    <DetailRow
                      label="CCA3 (ISO 3166‑1 α3)"
                      value={country.cca3}
                      mono
                    />
                    <DetailRow
                      label="CCN3 (ISO 3166‑1 №)"
                      value={country.ccn3}
                      mono
                    />
                    <DetailRow
                      label="CIOC (Olympic)"
                      value={country.cioc || "N/A"}
                      mono
                    />
                    <DetailRow
                      label="FIFA Code"
                      value={country.fifa || "N/A"}
                      mono
                    />
                    <DetailRow label="Status" value={country.status} />
                    <DetailRow
                      label="Top Level Domain"
                      value={country.tld?.join(", ")}
                      mono
                    />
                    <DetailRow label="Dial Code (IDD)" value={idd} mono />
                  </div>
                </SectionCard>
              </motion.div>

              {/* Time & Calendar */}
              <motion.div variants={blockVariants}>
                <SectionCard icon={Clock} title="Time & Calendar">
                  <div className="grid gap-0 sm:grid-cols-2">
                    <DetailRow
                      label="Timezones"
                      value={country.timezones?.join(", ")}
                    />
                    <DetailRow
                      label="Start of Week"
                      value={
                        country.startOfWeek
                          ? country.startOfWeek.charAt(0).toUpperCase() +
                            country.startOfWeek.slice(1)
                          : "N/A"
                      }
                    />
                  </div>
                </SectionCard>
              </motion.div>

              {/* Transport */}
              <motion.div variants={blockVariants}>
                <SectionCard icon={Car} title="Transport & Driving">
                  <div className="grid gap-0 sm:grid-cols-2">
                    <DetailRow
                      label="Driving Side"
                      value={
                        country.car?.side
                          ? country.car.side.charAt(0).toUpperCase() +
                            country.car.side.slice(1)
                          : "N/A"
                      }
                    />
                    <DetailRow label="Vehicle Signs" value={carSigns} />
                  </div>
                </SectionCard>
              </motion.div>

              {/* Postal */}
              <motion.div variants={blockVariants}>
                <SectionCard icon={Mail} title="Postal Code">
                  <div className="grid gap-0 sm:grid-cols-2">
                    <DetailRow label="Format" value={postalFormat} mono />
                    <DetailRow label="Regex Pattern" value={postalRegex} mono />
                  </div>
                </SectionCard>
              </motion.div>

              {/*Borders  */}
              <motion.div variants={blockVariants}>
                <SectionCard icon={Signpost} title="Borders">
                  {borders.length > 0 ? (
                    <div className="flex flex-wrap gap-2">
                      {borders.map((border) => (
                        <button
                          key={border}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3 py-1.5 text-sm font-semibold text-sky-700 transition hover:bg-sky-100 hover:border-sky-300"
                        >
                          <Navigation size={12} /> {border}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-500">
                      No land borders (Island / Coastal nation).
                    </p>
                  )}
                </SectionCard>
              </motion.div>

              {/* Alt Spellings */}
              <motion.div variants={blockVariants}>
                <SectionCard icon={BookOpen} title="Alternative Spellings">
                  <div className="flex flex-wrap gap-2">
                    {country.altSpellings?.map((spelling, idx) => (
                      <span
                        key={idx}
                        className="rounded-xl border border-gray-200 bg-gray-50 px-3 py-1.5 text-sm text-gray-700"
                      >
                        {spelling}
                      </span>
                    )) || <p className="text-sm text-gray-500">N/A</p>}
                  </div>
                </SectionCard>
              </motion.div>
              {/*Flag Description */}
              {country.flags?.alt && (
                <motion.div variants={blockVariants}>
                  <SectionCard icon={Flag} title="Flag Description">
                    <p className="text-sm leading-relaxed text-gray-600">
                      {country.flags.alt}
                    </p>
                  </SectionCard>
                </motion.div>
              )}

              {/*  Translations */}
              {translationEntries.length > 0 &&
                (() => {
                  const totalTransPages = Math.ceil(
                    translationEntries.length / TRANSLATIONS_PER_PAGE,
                  );
                  const transStart = translationPage * TRANSLATIONS_PER_PAGE;
                  const transEnd = transStart + TRANSLATIONS_PER_PAGE;
                  const visibleTranslations = translationEntries.slice(
                    transStart,
                    transEnd,
                  );

                  const transPages = generatePagination(
                    totalTransPages,
                    translationPage,
                  );

                  return (
                    <motion.div variants={blockVariants} className="w-full">
                      <SectionCard
                        icon={Earth}
                        title={`Translations (${translationEntries.length} languages)`}
                      >
                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                          {visibleTranslations.map(([code, trans]) => (
                            <motion.div
                              key={code}
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.3 }}
                              className="rounded-3xl border border-gray-200 bg-gray-50 p-4 transition-colors hover:bg-sky-50"
                            >
                              <p className="text-xs font-bold uppercase tracking-wider text-sky-600 mb-1">
                                {LANG_CODE_MAP[code] || code}
                              </p>
                              <p className="text-sm text-gray-900 font-medium">
                                {trans.official}
                              </p>
                              {trans.common !== trans.official && (
                                <p className="text-xs text-gray-500 mt-0.5">
                                  {trans.common}
                                </p>
                              )}
                            </motion.div>
                          ))}
                        </div>

                        {/* Pagination Controls */}
                        {totalTransPages > 1 && (
                          <div className="mt-6 flex w-full flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
                            <motion.button
                              whileHover={{ scale: 1.03, x: -2 }}
                              whileTap={{ scale: 0.97 }}
                              onClick={() =>
                                setTranslationPage((prev) => prev - 1)
                              }
                              disabled={translationPage === 0}
                              className="inline-flex items-center justify-center shrink-0 rounded-full border border-gray-200 bg-white p-2.5 text-sm font-semibold text-sky-600 shadow-sm transition-colors hover:bg-sky-50 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white"
                            >
                              <ChevronLeft className="h-5 w-5" />
                            </motion.button>

                            <div className="flex items-center gap-1.5">
                              {transPages.map((page, index) => (
                                <button
                                  key={index}
                                  disabled={page === "..."}
                                  className={`inline-flex items-center justify-center min-w-[2.25rem] rounded-full px-2.5 py-1.5 text-xs transition-colors ${page === "..." ? "bg-transparent cursor-default text-gray-400 !min-w-0 !px-1" : translationPage === page ? "bg-sky-600 font-bold text-white" : "border border-gray-200 bg-white font-semibold text-gray-600 shadow-sm hover:bg-sky-50"}`}
                                  onClick={() =>
                                    page !== "..." && setTranslationPage(page)
                                  }
                                >
                                  {page !== "..." ? page + 1 : "..."}
                                </button>
                              ))}
                            </div>

                            <motion.button
                              whileHover={{ scale: 1.03, x: 2 }}
                              whileTap={{ scale: 0.97 }}
                              onClick={() =>
                                setTranslationPage((prev) => prev + 1)
                              }
                              disabled={translationPage === totalTransPages - 1}
                              className="inline-flex items-center justify-center shrink-0 rounded-full border border-gray-200 bg-white p-2.5 text-sm font-semibold text-sky-600 shadow-sm transition-colors hover:bg-sky-50 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-white"
                            >
                              <ChevronRight className="h-5 w-5" />
                            </motion.button>
                          </div>
                        )}
                      </SectionCard>
                    </motion.div>
                  );
                })()}
            </div>
          </div>
        </motion.article>
      </section>
      <Footer />
    </>
  );
};
