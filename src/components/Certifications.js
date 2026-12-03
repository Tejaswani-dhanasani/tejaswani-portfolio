
import { motion } from "motion/react";
import { Award, BookOpen, CalendarDays } from "lucide-react";
import "./Certifications.css";

const certifications = [
     {
    title: "Internship Common Aptitude Test (ICAT)",
    organization: "Not specified in resume",
    date: "October 2026",
    type: "Assessment",
  },
  {
    title: "Bioinformatics with AI",
    organization:
      "Ethical Edufabrica Pvt. Ltd., in association with Wissen and AIIMS Bhubaneswar",
    date: "October 2025",
    type: "Online Training",
  },
  {
    title: "AI Tools and ChatGPT Workshop",
    organization: "be10x",
    date: "December 2025",
    type: "Workshop",
  },
  {
    title: "Breaking into Data Science and GenAI",
    organization: "Innomatics Research Labs",
    date: "July 2025",
    type: "Webinar",
  },
  {
    title: "International Seminar on Transgender Identity: Beyond Gender Norms",
    organization: "Andhra University",
    date: "March 2024",
    type: "International Seminar",
  },
  {
    title: "Water & Soil Analysis and Microbiological Techniques for Aquaculture Ponds",
    organization: "Andhra University & Avanti Aquaculture",
    date: "November 2023",
    type: "Training",
  },
  {
    title: "Clinical Blood Sample Analysis & Diagnostic Techniques",
    organization: "Sree Balaji Diagnostic Centre",
    date: "2023",
    type: "Training",
  },
  {
    title: "Food Nutrition & Health Education",
    organization: "Dr. V. S. Krishna Government Degree College",
    date: "July 2023",
    type: "Programme",
  },
  {
    title: "Biochemical Diagnostic Techniques in Disease Diagnosis",
    organization: "My Labs Diagnostics",
    date: "2022",
    type: "Training",
  },
  {
    title: "Nutritional Significance of Seafood",
    organization: "ICAR-CIFT",
    date: "August 2022",
    type: "Seminar",
  },
];

function Certifications() {
  return (
    <section className="certifications-section" id="certifications">
      <div className="certifications-container">

        <motion.div
          className="certifications-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="certifications-label">
            MY ACHIEVEMENTS
          </p>

          <h2>
            Certifications & <span>Continuous Learning</span>
          </h2>

          <p>
            Every certification represents a step in my
            journey of learning, exploring new technologies,
            and expanding my knowledge across different fields.
          </p>
        </motion.div>

        <div className="certifications-grid">

          {certifications.map((certification, index) => (
            <motion.div
              className="certification-card"
              key={certification.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: (index % 3) * 0.12,
              }}
              whileHover={{ y: -7 }}
            >

              <div className="certification-icon">
                <Award size={27} />
              </div>

              <span className="certification-type">
                {certification.type}
              </span>

              <h3>{certification.title}</h3>

              <div className="certification-organization">
                <BookOpen size={15} />
                <span>{certification.organization}</span>
              </div>

              <div className="certification-date">
                <CalendarDays size={15} />
                <span>{certification.date}</span>
              </div>

              <div className="certification-bottom">
                <span>LEARNING & DEVELOPMENT</span>
                <Award size={17} />
              </div>

            </motion.div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Certifications;
