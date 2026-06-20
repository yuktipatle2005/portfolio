import "../css/education.css";

function Education() {
  return (
    <section className="education" id="education">

      <h2>Education</h2>

      <div className="education-card">

        <h3>B.Tech in Computer Engineering</h3>

        <p>GH Raisoni College of Engineering and Management, Pune</p>

        <p><strong>2023 - 2027</strong></p>

        <p>CGPA : <strong>9.25 / 10</strong></p>

      </div>

      <div className="education-card">

        <h3>Higher Secondary Certificate (HSC)</h3>

        <p>Shri Datta Vidya Mandir, Butibori</p>

        <p>76%</p>

      </div>

      <div className="education-card">

        <h3>Secondary School Certificate (SSC)</h3>

        <p>Navjeevan Convent School</p>

        <p>92.4%</p>

      </div>

    </section>
  );
}

export default Education;