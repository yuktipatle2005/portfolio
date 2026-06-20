import "../css/skills.css";

function Skills() {

    const skills = [
        "Java",
        "JavaScript",
        "React.js",
        "Node.js",
        "Express.js",
        "MySQL",
        "MongoDB",
        "HTML",
        "CSS",
        "Git",
        "GitHub",
        "DSA",
        "OOP"
    ];

    return (
        <section className="skills" id="skills">

            <h2>Skills</h2>

            <div className="skills-container">

                {skills.map((skill,index)=>(
                    <div className="skill-card" key={index}>
                        {skill}
                    </div>
                ))}

            </div>

        </section>
    );
}

export default Skills;