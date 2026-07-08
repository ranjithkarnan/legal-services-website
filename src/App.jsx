import React from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import FloatingActions from "./components/FloatingActions.jsx";
import BackToTop from "./components/BackToTop.jsx";
import FloatingConsultationPopup from "./components/FloatingConsultationPopup.jsx";
import ScrollRevealManager from "./components/ScrollRevealManager.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import PracticeAreas from "./pages/PracticeAreas.jsx";
import Blog from "./pages/Blog.jsx";
import Contact from "./pages/Contact.jsx";
import Disclaimer from "./pages/Disclaimer.jsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.jsx";
import FAQ from "./pages/FAQ.jsx";
import PracticeAreaDetail from "./pages/PracticeAreaDetail.jsx";
import BlogArticle from "./pages/BlogArticle.jsx";
import Testimonials from "./pages/Testimonials.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  const location = useLocation();

  return (
    <div className="site-shell">
      <ScrollToTop />
      <Header />
      <main className="page-transition" key={location.pathname}>
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/practice-areas" element={<PracticeAreas />} />
          <Route path="/practice-areas/:slug" element={<PracticeAreaDetail />} />
          <Route path="/resources" element={<Blog />} />
          <Route path="/resources/:slug" element={<BlogArticle />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/disclaimer" element={<Disclaimer />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <FloatingActions />
      <BackToTop />
      <FloatingConsultationPopup />
      <ScrollRevealManager />
      <Footer />
    </div>
  );
}
