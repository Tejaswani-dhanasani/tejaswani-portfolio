
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation
} from "react-router-dom";

import { AnimatePresence, motion } from "motion/react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Project from "./components/Project";
import About from "./components/About";
import Contact from "./components/Contact";
import Experience from "./components/Experience";
import Certifications from "./components/Certifications";
import FloatingCodeBackground from "./components/FloatingCodeBackground";

import "./App.css";

function PageTransition({ children }) {
  return (
    <motion.div
      className="page-transition"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
    >
      {children}
    </motion.div>
  );
}

function AnimatedPages() {
  const location = useLocation();

  return (
    <div className="app-shell">

      {/* Permanent background */}
   <FloatingCodeBackground />
      {/* Navbar stays outside page transitions */}
      <Navbar />

      {/* Only page content changes */}
      <main className="page-content">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>

            <Route path="/" element={
              <PageTransition><Hero /></PageTransition>
            } />

            <Route path="/about" element={
              <PageTransition><About /></PageTransition>
            } />

            <Route path="/education" element={
              <PageTransition><Education /></PageTransition>
            } />

            <Route path="/skills" element={
              <PageTransition><Skills /></PageTransition>
            } />

            <Route path="/projects" element={
              <PageTransition><Project /></PageTransition>
            } />

            <Route path="/experience" element={
              <PageTransition><Experience /></PageTransition>
            } />

            <Route path="/certifications" element={
              <PageTransition><Certifications /></PageTransition>
            } />

            <Route path="/contact" element={
              <PageTransition><Contact /></PageTransition>
            } />

          </Routes>
        </AnimatePresence>
      </main>

    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AnimatedPages />
    </BrowserRouter>
  );
}

export default App;
