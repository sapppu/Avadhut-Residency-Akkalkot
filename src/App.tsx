/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Rooms } from "./pages/Rooms";
import { Gallery } from "./pages/Gallery";
import { Location } from "./pages/Location";
import { Amenities } from "./pages/Amenities";
import { Contact } from "./pages/Contact";
import { About } from "./pages/About";
import { LanguageProvider } from "./i18n/LanguageContext";

export default function App() {
  return (
    <LanguageProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="rooms" element={<Rooms />} />
            <Route path="gallery" element={<Gallery />} />
            <Route path="location" element={<Location />} />
            <Route path="amenities" element={<Amenities />} />
            <Route path="contact" element={<Contact />} />
            <Route path="about" element={<About />} />
          </Route>
        </Routes>
      </Router>
    </LanguageProvider>
  );
}
