
import { motion } from "motion/react";
import "./Experience.css";

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-container">

        <motion.div
          className="experience-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="experience-label">MY JOURNEY</p>

          <h2>
            My Journey & <span>Experience</span>
          </h2>

          <p className="experience-intro">
            Every experience has shaped my learning,
            creativity, and passion for growth.
          </p>
        </motion.div>

        <div className="experience-timeline">

          {/* ACADEMIC EXPERIENCE */}

          <motion.div
            className="experience-card"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="experience-icon">
              <span>🎓</span>
            </div>

            <div className="experience-content">
              <span className="experience-category">
                ACADEMIC EXPERIENCE
              </span>

              <h3>Scientific Learning & Research</h3>

              <h4>
                M.Sc. Human Genetics & B.Sc. Life Sciences
              </h4>

              <p>
                My academic journey provided me with a
                strong foundation in scientific research,
                analytical thinking, problem-solving, and
                understanding complex concepts. Through
                my studies, I developed attention to detail,
                research skills, and a systematic approach
                to learning. These experiences continue to
                influence the way I approach challenges in
                technology and software development.
              </p>

              <div className="experience-tags">
                <span>Research</span>
                <span>Analytical Thinking</span>
                <span>Problem Solving</span>
                <span>Scientific Knowledge</span>
              </div>
            </div>
          </motion.div>

          {/* WEB DEVELOPMENT EXPERIENCE */}

          <motion.div
            className="experience-card"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="experience-icon">
              <span>💻</span>
            </div>

            <div className="experience-content">
              <span className="experience-category">
                WEB DEVELOPMENT EXPERIENCE
              </span>

              <h3>Independent Learning & Project Development</h3>

              <h4>
                Frontend Development & Application Building
              </h4>

              <p>
                I have been developing my skills in web
                development through independent learning
                and hands-on projects. I have explored
                technologies such as HTML, CSS, JavaScript,
                and React.js while building interactive,
                responsive, and user-friendly web applications.
                Through project development, I have gained
                practical experience in designing interfaces,
                implementing functionality, managing application
                components, debugging issues, and improving
                user experiences.
              </p>

              <div className="experience-tags">
                <span>HTML</span>
                <span>CSS</span>
                <span>JavaScript</span>
                <span>React.js</span>
                <span>Responsive Design</span>
                <span>Project Development</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default Experience;
