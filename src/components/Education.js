
import { motion } from 'motion/react';
import './Education.css';

function Genetics() {
  return (
    <section className="genetics-section" id="education">
      <div className="container">

        <motion.div
          className="genetics-content"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >

          <p className="genetics-label">
            MY ACADEMIC BACKGROUND
          </p>

          <h2>
            Where Science Meets <span>Technology</span>
          </h2>

          <div className="education-grid">

            {/* MASTER'S DEGREE */}

            <motion.div
              className="genetics-card"
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
            >

              <div className="education-visual dna-visual">
                <div
                  className="dna-animation"
                  role="img"
                  aria-label="Animated DNA double helix"
                >
                  {Array.from({ length: 12 }, (_, index) => (
                    <div
                      className="dna-pair"
                      key={index}
                      style={{ '--i': index }}
                    >
                      <span className="dna-strand-one"></span>
                      <span className="dna-connector"></span>
                      <span className="dna-strand-two"></span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="education-card-content">

                <h3>
                  Master of Science (M.Sc.) in<br></br> Human Genetics
                </h3>

                <p className="degree-status">
                  Successfully Completed
                </p>

                <p className="genetics-description">
                  My academic journey in Genetics has
                  developed my scientific thinking,
                  analytical abilities and understanding
                  of biological systems. I bring this
                  scientific perspective into my journey
                  in software development.
                </p>

                <div className="genetics-interests">
                  <span>Genetics</span>
                  <span>Molecular Biology</span>
                  <span>Scientific Research</span>
                  <span>Bioinformatics</span>
                  <span>Data Analysis</span>
                </div>

              </div>

            </motion.div>


            {/* BACHELOR'S DEGREE */}

            <motion.div
              className="genetics-card"
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
            >

              <div className="education-visual microscope-visual">
                <div
                  className="microscope-animation"
                  role="img"
                  aria-label="Animated laboratory microscope"
                >
                  <div className="microscope-eyepiece"></div>

                  <div className="microscope-body">
                    <div className="microscope-arm"></div>
                    <div className="microscope-joint"></div>
                    <div className="microscope-lens"></div>
                    <div className="microscope-stage"></div>
                    <div className="microscope-base"></div>
                    <div className="microscope-light"></div>
                  </div>
                </div>
              </div>

              <div className="education-card-content">

                <h3>
                  Bachelor of Science (B.Sc.) in<br></br>
                  Microbiology, Biochemistry & Chemistry
                </h3>

                <p className="degree-status">
                  Successfully Completed
                </p>

                <p className="genetics-description">
                  My Bachelor's degree provided me with a
                  strong foundation in Microbiology,
                  Biochemistry, and Chemistry. Throughout
                  my academic journey, I developed an
                  understanding of microorganisms,
                  biochemical processes, chemical principles,
                  and laboratory techniques while
                  strengthening my analytical thinking,
                  scientific knowledge, and research skills.
                </p>

                <div className="genetics-interests">
                  <span>Medical Microbiology</span>
                  <span>Molecular Biology</span>
                  <span>Scientific Research</span>
                  <span>
                    Industrial Techniques
                    (Electrophoresis, Centrifugation,
                    Colorimetry, Microscopy, etc.)
                  </span>
                  <span>Clinical Skills</span>
                </div>

              </div>

            </motion.div>

          </div>

        </motion.div>

      </div>
    </section>
  );
}

export default Genetics;
