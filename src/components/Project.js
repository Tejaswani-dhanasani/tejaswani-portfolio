
import { motion } from "motion/react";
import "./Project.css";

function Project() {
  const project = [
    {
      title: "Aarogya Drishti",
      description:
        "Aarogya Drishti is an AI-assisted healthcare platform focused on supporting the early detection of oral cancer. The project aims to bring artificial intelligence and healthcare technology together to encourage early identification, improve awareness, and support better healthcare outcomes.",
      tech: ["Express.js", "React.js", "Node.js", "FastAPI", "PostgreSQL", "Machine Learning"],
      type: "Healthcare",
    },
    {
      title: "Tribal Udaan",
      description:
        "Tribal Udaan is a web-based platform designed to promote digital awareness and provide access to information and opportunities for tribal communities. The project focuses on using technology to support community empowerment, improve awareness, and help connect people with relevant opportunities.",
      tech: ["React.js", "Node.js", "Express.js", "MongoDB"],
      type: "EducationS Empowerment",
    },
  ];

  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        <motion.div
          className="projects-heading"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span>MY CREATIVE WORK</span>
          <h2>My Projects</h2>
          <p>Turning ideas into practical digital solutions.</p>
        </motion.div>

        <div className="projects-grid">
          {project.map((project, index) => (
            <motion.div
              className="project-card"
              key={project.title}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
              }}
              whileHover={{ y: -9 }}
            >
              <span className="project-type">
                {project.type}
              </span>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-tech">
                {project.tech.map((tech) => (
                  <motion.span
                    key={tech}
                    whileHover={{ scale: 1.06 }}
                  >
                    {tech}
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

export default Project;
