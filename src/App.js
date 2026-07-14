import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Cart from "./pages/Cart";
import ProjectDetails from "./pages/ProjectDetails";
import Wishlist from "./pages/Wishlist";
import "./App.css";

import Address from "./pages/Address";
import Checkout from "./pages/Checkout";

import Orders from "./pages/Orders";
import Reviews from "./pages/Reviews";

import Profile from "./pages/Profile";
import CategoryPage from "./pages/CategoryPage";

import StudyMaterial from "./pages/StudyMaterial";
import PYQPage from "./pages/PYQPage";
import IndustryNews from "./pages/IndustryNews";
import NotesPage from "./pages/NotesPage";
import BusinessPage from "./pages/BusinessPage";
import RequestQuote from "./pages/RequestQuote";
import SocialHub from "./pages/SocialHub";


function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/cart" element={<Cart />} />

        <Route path="/wishlist" element={<Wishlist />} />

        <Route path="/project/:id" element={<ProjectDetails />} />

        <Route path="/category/:categoryName" element={<CategoryPage />} />

        <Route path="/address" element={<Address />} />

        <Route path="/checkout" element={<Checkout />} />

        <Route path="/orders" element={<Orders />} />

        <Route path="/reviews" element={<Reviews />} />

        <Route path="/profile" element={<Profile />} />

        <Route path="/study-material/:branch" element={<StudyMaterial />} />
        <Route path="/study-material/:branch/pyq" element={<PYQPage />} />
        <Route path="/study-material/:branch/news" element={<IndustryNews />} />
        <Route
               //path="/study-material/:branch/vacancies"
               //element={<Navigate to="https://www.sarkariresult.com/" replace />}
             />
        <Route path="/study-material/:branch/notes" element={<NotesPage />} />
        <Route path="/business" element={<BusinessPage />} />
        <Route path="/request-quote" element={<RequestQuote />} />
        <Route path="/social" element={<SocialHub />} />

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;
