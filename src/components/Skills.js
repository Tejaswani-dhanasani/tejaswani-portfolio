
import { motion } from "motion/react";
import "./Skills.css";

function Skills() {

  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["Python", "JavaScript"],
    },
    {
      title: "Frontend Development",
      skills: ["HTML5", "CSS3", "React.js", "Responsive Design"],
    },
    {
      title: "Backend Development",
      skills: ["Node.js", "Express.js", "FastAPI"],
    },
    {
      title: "Databases",
      skills: ["MongoDB", "SQL", "PostgreSQL", "IndexDB"],
    },
    {
      title: "Tools & Platforms",
      skills: ["Git", "GitHub", "Vercel"],
    },
    {
      title: "Bioinformatics",
      skills: [
        "NCBI BLAST",
        "FASTA / FASTQ",
        "UniProt",
        "R/Python for Bioinformatics",
      ],
    },
    {
      title: "Genetics & Molecular Biology",
      skills: [
        "Molecular Biology",
        "DNA Extraction",
        "PCR",
        "Genotyping",
        "Research",
      ],
    },
  ];

  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">

        <motion.div
          className="skills-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span>WHAT I WORK WITH</span>
          <h2>My Technical Toolkit</h2>
          <p>A Blend of Technology, Creativity & Science</p>
        </motion.div>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <motion.div
              className="skill-card"
              key={category.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
              whileHover={{ y: -7 }}
            >
              <h3>{category.title}</h3>

              <div className="skill-list">
                {category.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.2 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Skills;
