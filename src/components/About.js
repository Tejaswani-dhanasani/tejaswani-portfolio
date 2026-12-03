
import { motion } from "motion/react";
import "./About.css";

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <motion.div
          className="about-heading"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span>A Little More</span>
          <h2>About Me</h2>
        </motion.div>

        <div className="about-content">

          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -45 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <h3>
              Meet Tejaswani<br />
              Exploring the World of Code, Creativity & Innovation.
            </h3>

            <p>
              With a foundation in Genetics and a passion for technology, I'm on an exciting journey into software development. I love learning, solving problems, and creating innovative digital experiences that bring ideas to life.
            </p>

            <p>
              My journey began with Human Genetics, where I developed a passion for research, analytical thinking, and solving complex problems. Now, I'm channeling those skills into the world of technology, exploring software development and creating digital solutions that bring creativity and innovation together.
            </p>

            <p>
              I'm passionate about turning ideas into reality through code. From building applications to exploring new technologies, I enjoy every opportunity to learn, experiment, solve problems, and grow as a developer.
            </p>

            <div className="about-highlight">
              <h4>Beyond code</h4>
              <p>
                Stay curious. Embrace creativity. Turn ideas into impact.
              </p>
            </div>
          </motion.div>

          <motion.div
            className="about-details"
            initial={{ opacity: 0, x: 45 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
          >
            <motion.div className="detail-card" whileHover={{ y: -8 }}>
              <span>✦</span>
              <h4>Education</h4>
              <p>M.Sc. Human Genetics</p>
            </motion.div>

            <motion.div className="detail-card" whileHover={{ y: -8 }}>
              <span>⌘</span>
              <h4>Interest</h4>
              <p>Software Development</p>
            </motion.div>

            <motion.div className="detail-card" whileHover={{ y: -8 }}>
              <span>&lt;/&gt;</span>
              <h4>Focus</h4>
              <p>Learning & Building Projects</p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default About;
