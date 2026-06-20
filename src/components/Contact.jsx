import "../css/contact.css";
import { FaGithub, FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";

function Contact() {

    return (

        <section className="contact" id="contact">

            <h2>Contact Me</h2>

            <div className="contact-box">

                <p><FaEnvelope /> yuktipatle563@gmail.com</p>

                <p><FaPhone /> +91-8766612475</p>

                <p>
                    <FaGithub />

                    <a
                        href="https://github.com/yuktipatle2005"
                        target="_blank"
                        rel="noreferrer"
                    >
                        github.com/yuktipatle2005
                    </a>
                </p>

                <p>
                    <FaLinkedin />

                    <a
                        href="https://linkedin.com/in/yukti-patle-6890752a6"
                        target="_blank"
                        rel="noreferrer"
                    >
                        LinkedIn Profile
                    </a>
                </p>

            </div>

        </section>

    );
}

export default Contact;