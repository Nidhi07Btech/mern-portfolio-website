import "./App.css";

function App() {

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = {
      name: e.target.name.value,
      email: e.target.email.value,
      message: e.target.message.value
    };

    try {
      const response = await fetch("http://localhost:5000/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();
      alert(result.message);

      e.target.reset();

    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div>

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">Nidhi's Protfolio Website</h2>
        <div className="nav-links">
          
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <h1>Hello, I'm Nidhi Agrawal</h1>
        <p>Full Stack Web Developer</p>
        <button onClick={() => window.location="#projects"}>
          View My Work
        </button>
      </section>

      {/* About */}
      {/* <section id="about" className="about">
        <div className="container">
          <h2>About Me</h2>
          <p>
            I am a Full Stack Developer skilled in MERN stack.
            I enjoy building web applications and learning new technologies.
          </p>
        </div>
      </section> */}
      <section id="about" className="about">

<div className="container about-grid">

<div>

<h2>About Me</h2>

<p>
I am a passionate Full Stack Developer with experience building
modern web applications using the MERN stack.
</p>

<p>
I enjoy creating responsive interfaces, building secure APIs
and designing scalable systems.
</p>

<p>
My focus is writing clean code, solving complex problems
and continuously learning new technologies.
</p>

</div>


<div className="about-stats">

<div className="stat">
<h3>5+</h3>
<p>Projects</p>
</div>

<div className="stat">
<h3>MERN</h3>
<p>Stack</p>
</div>

<div className="stat">
<h3>Fullstack</h3>
<p>Developer</p>
</div>

</div>

</div>

</section>

      {/* Projects */}
      <section id="projects" className="projects">
        <div className="container">

          <h2>My Projects</h2>

          <div className="project-grid">

            <div className="card">
              <h3>Student Management System</h3>
              <p>
                Web app to manage student records using Node.js and MongoDB.
              </p>
            </div>

            <div className="card">
              <h3>Blog Website</h3>
              <p>
                Users can create and read blog posts with authentication.
              </p>
            </div>

            <div className="card">
              <h3>E-commerce Store</h3>
              <p>
                Product listing, cart and order management system.
              </p>
            </div>

          </div>

        </div>
      </section>

       {/* SKILLS */}

       <section id="skills" className="skills">

     <div className="container">

     <h2>Skills</h2>

    <div className="skills-grid">

     <div className="skill">React</div>
     <div className="skill">Node.js</div>
     <div className="skill">Express</div>
     <div className="skill">MongoDB</div>
     <div className="skill">JavaScript</div>
     <div className="skill">HTML</div>
     <div className="skill">CSS</div>
     <div className="skill">Git</div>

     </div>

     </div>

  </section>


      {/* Contact */}
      <section id="contact" className="contact">
        <div className="container">

          <h2>Contact Me</h2>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email"
              required
            />

            <textarea
              name="message"
              placeholder="Your Message"
              required
            />

            <button type="submit">
              Send Message
            </button>

          </form>

        </div>
      </section>


    {/* FOOTER */}
<footer className="footer">

<div className="container footer-content">

<p>© {new Date().getFullYear()} Nidhi Agrawal</p>

<div className="footer-links">

<a href="https://github.com/">GitHub</a>

<a href="https://linkedin.com/">LinkedIn</a>

<a href="#">Resume</a>

</div>

</div>

</footer>
</div>
);
}

export default App;