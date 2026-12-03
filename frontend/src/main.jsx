import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import HomePage from "./Landing_page/Home/HomePage.jsx";
import Signup from "./Landing_page/signup/signup.jsx";
import AboutPage from "./Landing_page/About/About_page.jsx";
import ProductPage from "./Landing_page/product/product_page.jsx";
import PricingPage from "./Landing_page/Pricing/PricingPage.jsx";
import SupportPage from "./Landing_page/Support/support_page.jsx";
import NotFound from "./Landing_page/Not_found.jsx";

import Navbar from "./Landing_page/Navbar.jsx";
import Footer from "./Landing_page/Footer.jsx";

import { BrowserRouter, Routes, Route } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/About" element={<AboutPage />} />
        <Route path="/product" element={<ProductPage />} />
        <Route path="/Pricing" element={<PricingPage />} />
        <Route path="/Support" element={<SupportPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />

    </BrowserRouter>
  </StrictMode>
)