import { Link } from 'react-router-dom'

const Home = () => {
  const skills = [
    "HTML", "CSS", "Python", "GitHub", "Pandas", "NumPy", "UI/UX Design"
  ]

  const interests = [
    { title: "Data Analyst", icon: "📊" },
    { title: "UI/UX Design", icon: "✨" },
    { title: "Machine Learning (ML)", icon: "🧠" },
    { title: "Artificial Intelligence (AI)", icon: "🤖" },
    { title: "Web Development", icon: "🌐" }
  ]

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-text">
            <h4>Hi there! 👋 I am</h4>
            <h1 className="text-gradient">Vanshika Batra</h1>
            <p>
              An aspiring developer passionate about building modern web experiences and exploring artificial intelligence. 
              Always eager to learn and create impactful solutions.
            </p>
            <div className="flex gap-2">
              <Link to="/projects" className="btn btn-primary">View My Work</Link>
              <a href="#contact" className="btn btn-outline">Contact Me</a>
            </div>
          </div>
          <div className="hero-image-container">
            <div className="hero-image-wrapper">
              {/* Placeholder profile image, user can replace this later */}
              <img 
                src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Vanshika Batra" 
                className="hero-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section className="section bg-card" id="about">
        <div className="container">
          <h2>About Me</h2>
          <div className="card">
            <p>
              I am a data-driven student passionate about uncovering insights and building intuitive digital experiences. 
              My expertise bridges the gap between complex data analysis and user-centric design, allowing me to build solutions 
              that are not only intelligent but also accessible.
            </p>
            <p>
              From training machine learning models using Python, Pandas, and NumPy, to designing sleek user interfaces, 
              I enjoy tackling multidisciplinary challenges. I am constantly expanding my knowledge in AI and Web Development, 
              and I am actively seeking opportunities to apply my skills to real-world, impactful projects.
            </p>
          </div>
        </div>
      </section>

      {/* Research Interests Section */}
      <section className="section">
        <div className="container">
          <h2>Research Interests</h2>
          <div className="grid grid-cols-3 gap-4" style={{ marginTop: '2rem' }}>
            {interests.map((interest, index) => (
              <div key={index} className="card interest-card">
                <div className="interest-icon">{interest.icon}</div>
                <h3>{interest.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills & Personal Details Section */}
      <section className="section" id="contact">
        <div className="container">
          <div className="grid grid-cols-2 gap-4">
            
            {/* Skills */}
            <div>
              <h2>Technical Skills</h2>
              <div className="card skills-container">
                {skills.map((skill, index) => (
                  <span key={index} className="skill-pill">{skill}</span>
                ))}
              </div>
            </div>

            {/* Personal Details */}
            <div>
              <h2>Personal Details</h2>
              <div className="card contact-list">
                <div className="contact-item">
                  <div className="contact-icon">📱</div>
                  <div className="contact-info">
                    <h4>Phone</h4>
                    <p>7815975452</p>
                  </div>
                </div>
                
                <div className="contact-item">
                  <div className="contact-icon">📧</div>
                  <div className="contact-info">
                    <h4>Personal Email</h4>
                    <p>vanshikabatrakt07@gmail.com</p>
                  </div>
                </div>
                
                <div className="contact-item">
                  <div className="contact-icon">🎓</div>
                  <div className="contact-info">
                    <h4>College Email</h4>
                    <p>se23umcs062@mahindrauniversity.edu.in</p>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon">🔗</div>
                  <div className="contact-info">
                    <h4>GitHub</h4>
                    <p><a href="https://github.com/Vanshikakt-07" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-primary)' }}>github.com/Vanshikakt-07</a></p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  )
}

export default Home
