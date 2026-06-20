import "../css/projects.css";

function Projects() {

  const projects = [

    {
      title: "Student Toolkit Pro",
      description:
        "An all-in-one student utility web application featuring Percentage Calculator, CGPA to Percentage Converter, Age Calculator, Password Generator, Word Counter, Scientific Calculator .",

      tech: "React • Vite • JavaScript • CSS",

      github: "https://github.com/yuktipatle2005/student-toolkit-pro",

      live: "https://student-toolkit-pro-pied.vercel.app/"
    },

    {
      title: "Wanderlust",

      description:
        "A full-stack travel accommodation platform with authentication, image uploads, reviews, CRUD operations and REST APIs.",

      tech: "Node.js • Express • MongoDB • Bootstrap",

      github: "https://github.com/yuktipatle2005/wanderlust",

      live: "https://wanderlust-1-d0gg.onrender.com/listings"
    }

  ];

  return (

    <section className="projects" id="projects">

      <h2>Projects</h2>

      <div className="project-container">

        {projects.map((project, index) => (

          <div className="project-card" key={index}>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <span>{project.tech}</span>

            <div className="project-buttons">

              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>

              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
              >
                Live Demo
              </a>

            </div>

          </div>

        ))}

      </div>

    </section>

  );
}

export default Projects;