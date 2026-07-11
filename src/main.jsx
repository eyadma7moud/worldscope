import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

const API_KEY = import.meta.env.VITE_REST_COUNTRIES_API_KEY;

const getCountries = async () => {
  const res = await fetch(
    "https://api.restcountries.com/countries/v5?q=egypt",
    {
      headers: {
        Authorization: `Bearer ${API_KEY}`,
      },
    },
  );

  const data = await res.json();
  console.log(data);
};

getCountries()