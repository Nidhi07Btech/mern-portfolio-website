// import "./App.css";
// import { useEffect, useState } from "react";

// function Portfolio() {

//   const [projects, setProjects] = useState([]);

//   useEffect(() => {
//     fetchProjects();
//   }, []);

//   const fetchProjects = async () => {
//     try {
//       const res = await fetch("http://localhost:5000/api/projects");
//       const data = await res.json();
//       setProjects(data);
//     } catch (error) {
//       console.error(error);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const formData = {
//       name: e.target.name.value,
//       email: e.target.email.value,
//       message: e.target.message.value
//     };

//     try {

//       const response = await fetch("http://localhost:5000/api/contact", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json"
//         },
//         body: JSON.stringify(formData)
//       });

//       const result = await response.json();
//       alert(result.message);
//       e.target.reset();

//     } catch (error) {
//       console.error(error);
//     }
//   };

//   return (

// <div className="portfolio">

// {/* NAVBAR */}

// <nav className="navbar">
// <div className="container nav-container">
// <h2 className="logo">Nidhi Agrawal</h2>

// <div className="nav-links">
// <a href="#about">About</a>
// <a href="#skills">Skills</a>
// <a href="#projects">Projects</a>
// <a href="#contact">Contact</a>
// </div>
// </div>
// </nav>


// {/* HERO */}

// <div className="hero-text">

// <h1>Hello, I'm Nidhi Agrawal</h1>

// <p className="hero-sub">
// Full Stack Web Developer specializing in the MERN stack.
// I build scalable web applications and solve real-world problems.
// </p>

// <div className="hero-buttons">

// <button
// className="hero-btn"
// onClick={() =>
// document.getElementById("projects").scrollIntoView({ behavior: "smooth" })
// }
// >
// View My Projects
// </button>

// <a
// href="https://github.com/yourgithub"
// target="_blank"
// className="hero-btn outline"
// >
// GitHub
// </a>

// <a
// href="https://linkedin.com"
// target="_blank"
// className="hero-btn outline"
// >
// LinkedIn
// </a>

// </div>

// </div>

// {/* ABOUT */}

// <section id="about" className="about">

// <div className="container about-grid">

// <div>

// <h2>About Me</h2>

// <p>
// I am a passionate Full Stack Developer with experience building
// modern web applications using the MERN stack.
// </p>

// <p>
// I enjoy creating responsive interfaces, building secure APIs
// and designing scalable systems.
// </p>

// <p>
// My focus is writing clean code, solving complex problems
// and continuously learning new technologies.
// </p>

// </div>


// <div className="about-stats">

// <div className="stat">
// <h3>5+</h3>
// <p>Projects</p>
// </div>

// <div className="stat">
// <h3>MERN</h3>
// <p>Stack</p>
// </div>

// <div className="stat">
// <h3>Fullstack</h3>
// <p>Developer</p>
// </div>

// </div>

// </div>

// </section>


// {/* SKILLS */}

// <section id="skills" className="skills">

// <div className="container">

// <h2>Skills</h2>

// <div className="skills-grid">

// <div className="skill">React</div>
// <div className="skill">Node.js</div>
// <div className="skill">Express</div>
// <div className="skill">MongoDB</div>
// <div className="skill">JavaScript</div>
// <div className="skill">HTML</div>
// <div className="skill">CSS</div>
// <div className="skill">Git</div>

// </div>

// </div>

// </section>


// {/* PROJECTS */}

// <section id="projects" className="projects">

// <div className="container">

// <h2>My Projects</h2>

// <div className="project-grid">

// {projects.map((project) => (

// <div className="card" key={project._id}>

// <h3>{project.title}</h3>

// <p>{project.description}</p>

// <div className="project-tags">
// <span>MERN</span>
// <span>React</span>
// <span>MongoDB</span>
// </div>

// <div className="project-links">

// <a href={project.github} target="_blank">
// GitHub
// </a>

// <a href={project.demo} target="_blank">
// Live Demo
// </a>

// </div>

// </div>

// ))}

// </div>

// </div>

// </section>


// {/* CONTACT */}

// <section id="contact" className="contact">

// <div className="container">

// <h2>Contact Me</h2>

// <form onSubmit={handleSubmit} className="contact-form">

// <input type="text" name="name" placeholder="Your Name" required/>

// <input type="email" name="email" placeholder="Your Email" required/>

// <textarea name="message" placeholder="Your Message" required/>

// <button type="submit">Send Message</button>

// </form>

// </div>

// </section>


// {/* FOOTER */}


// <footer className="footer">

// <div className="container footer-content">

// <p>© {new Date().getFullYear()} Nidhi Agrawal</p>

// <div className="footer-links">

// <a href="https://github.com/">GitHub</a>

// <a href="https://linkedin.com/">LinkedIn</a>

// <a href="#">Resume</a>

// </div>

// </div>

// </footer>

// </div>
// );
// }

// export default Portfolio;