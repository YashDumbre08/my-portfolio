import React, { useState, useEffect } from 'react'; 
import { motion } from 'framer-motion';
import { Mail, MapPin, ExternalLink, Phone, Instagram,Facebook } from 'lucide-react';
import './App.css'; 

// --- 1. SUB-COMPONENTS (Must be defined above App) ---
const SkillBar = ({ name, level }) => (
  <div className="skill-item">
    <div className="skill-labels"><span>{name}</span></div>
    <div className="progress-bg">
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="progress-fill"
      />
    </div>
  </div>
);

const ProjectCard = ({ title, desc, img }) => (
  <motion.div whileHover={{ y: -10 }} className="project-card">
    <img src={img || "/my-photo1.jpeg"} alt={title} />
    <div className="project-overlay">
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  </motion.div>
);

// --- 2. MAIN APP COMPONENT ---
export default function App() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        alert("Message sent to database!");
        setFormData({ name: '', email: '', message: '' });
      }
    } catch (err) { alert("Backend not connected!"); }
  };

  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const moveCursor = (e) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  return (
    <div className="portfolio-root">
      {/* CURSOR LIGHT */}
      <div 
        className="cursor-glow" 
        style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }} 
      />
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-logo"></div>
        <div className="nav-links">
          <a href="#home">Home 🏠</a>
          <a href="#about">About Me 👋</a>
          <a href="#skills">Skills 🛠</a>
          <a href="#projects">Projects 📁</a>
          <a href="#contact">Contact 📮</a>
          <button className="feedback-btn">Feedback</button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="hero-section">
        <div className="hero-content">
          <div className="profile-wrapper">
            <img src="/my-photo1.jpeg" alt="Yash Dumbre" className="profile-img" />
          </div>
          <div className="hero-text">
            <h1>Welcome!</h1>
            <h2>I am Yash Dumbre, a <span className="cyan-text">MERN Stack Developer and an ML Enthusiast</span> based in Mumbai, Maharashtra, India.</h2>
            <p><h3>I'm a software developer and currently a Computer Science Student with a passion for learning and growing!</h3></p>
            <button className="resume-download">My Resume</button>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="section about-area">
        <h2 className="section-title">About Me</h2>
        <div className="about-card">
          <p><h2>I am a dedicated MERN Stack Developer and an ML Enthusiast with a passion for building scalable and user-centric web and ML applications. Having a strong foundation in MongoDB, Express.js, React, and Node.js, I enjoy turning complex problems into simple, beautiful, and intuitive designs. As a fresher based in Mumbai, I am constantly learning new technologies to stay at the forefront of the industry and am ready to contribute to impactful projects.</h2></p>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section id="skills" className="section">
        <h2 className="section-title">Skills</h2>
        <div className="skills-container">
          <SkillBar name="HTML & CSS" level={95} />
          <SkillBar name="C and C++" level={80} />
          <SkillBar name="Java" level={75} />
          <SkillBar name="Python" level={70} />
          <SkillBar name="JavaScript, React" level={88} />
        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section id="projects" className="section">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          <ProjectCard title="Virtual Bank Management System" desc="Banking system using JAVA" img="/image.png" />
          <ProjectCard title="Movie Recommender" desc="ML Project" img="/image copy.png"/>
          <ProjectCard title="Weather App" desc="Weather prediction using MERN" img="/image2.jpg" />
          <ProjectCard title="Travel Planner App" desc="Travel Planner and Iternary Maker using MERN Stack" img="/image3.jpg"/>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="section contact-container">
        <div className="contact-info">
          <h2>Get in <span className="cyan-text">touch:</span></h2>
          <p><Mail size={18} /> yashdumbre0805@gmail.com</p>
          <p><Phone size={18} /> +91 9930940265</p>
          <p><Facebook size={18} /> Yash Dumbre</p> 
          <p><Instagram size={18} /> @yash__dumbre</p>
          <p><MapPin size={18} /> Dombivli, India</p>
        </div>
        
        <form className="contact-form-box" onSubmit={handleSubmit}>
          <label>Your Name:</label>
          <input type="text" placeholder="Enter your name" value={formData.name} 
                 onChange={(e) => setFormData({...formData, name: e.target.value})} required />
          
          <label>Your Email:</label>
          <input type="email" placeholder="Enter your email" value={formData.email}
                 onChange={(e) => setFormData({...formData, email: e.target.value})} required />
          
          <label>Write your message here:</label>
          <textarea placeholder="Enter your message" value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})} required />
          
          <button type="submit" className="send-btn">Send Message</button>
        </form>
      </section>
    </div>
  );
}