import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import NotFound from "./Pages/NotFound";
import WonderDetails from "./Pages/WonderDetails";
import { Countries } from "./Pages/Countries";
import { CountryDetails } from "./Components/CountryDetails";
import MapPage from "./Pages/MapPage";
import Contact from "./Pages/Contact";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route index element={<Home />} />
          <Route path="countries" element={<Countries />} />
          <Route path="countries/:id" element={<CountryDetails />} />
          <Route path="wonder/:id" element={<WonderDetails />} />
          <Route path="map" element={<MapPage />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
