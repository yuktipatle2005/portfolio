import "../css/hero.css";
import {
  FaDownload,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

function Hero() {
  return (
    <section className="hero" id="home">

      <h1>Hello, I'm</h1>

      <h2>Yukti Patle</h2>

      <h3>Software Engineer</h3>

      <p>
        Computer Engineering student passionate about Java, React.js,
        Node.js, MySQL, and building real-world web applications.
        I enjoy solving problems, learning new technologies,
        and developing user-friendly software.
      </p>

      <div className="buttons">

        <a href="#projects" className="btn">
          View Projects
        </a>

        <a href="#contact" className="btn btn-outline">
         Contact Me
         </a>

        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="btn"
        >
          <FaDownload /> Download Resume
        </a>

      </div>

      <div className="social-links">

        <a
          href="https://github.com/yuktipatle2005"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub /> GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/yukti-patle-6890752a6"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaLinkedin /> LinkedIn
        </a>

      </div>

    </section>
  );
}

export default Hero;