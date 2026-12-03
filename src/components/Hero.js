
import { motion } from "motion/react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-container">

        {/* LEFT SIDE - INTRODUCTION */}

        <motion.div
          className="hero-content"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="hero-greeting">
            A LITTLE WORLD OF MY OWN
          </p>

          <h1>
            <span>I'm </span>Tejaswani <span>Dhanasani</span>
          </h1>

          <h2>
            Crafting Ideas into Experiences That Inspire.
          </h2>

          <p className="hero-description">
            I'm an aspiring software developer passionate about
            transforming creative ideas into meaningful digital
            experiences. I enjoy building intuitive, user-friendly
            applications, exploring innovative technologies, and
            combining creativity with problem-solving to create
            solutions that make a difference.
          </p>

          <div className="hero-buttons">

            <a href="/projects" className="primary-btn">
              My Work & Creations
            </a>

            <a href="/contact" className="secondary-btn">
              Let's Build Something Great
            </a>

          </div>
        </motion.div>

        {/* RIGHT SIDE - PROFILE PHOTO */}

        <motion.div
          className="hero-image"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
        >

          <motion.div
            className="image-frame"
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >

            <img
              src="/profile.jpg"
              alt="Tejaswani"
            />

          </motion.div>

        </motion.div>

      </div>

    </section>
  );
}

export default Hero;
