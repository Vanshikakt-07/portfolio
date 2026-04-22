const Projects = () => {
  const projectList = [
    {
      id: 1,
      title: "Racism and Hate Speech in Social Media",
      description: "An AI-driven analysis tool that detects and classifies hate speech and racist comments on social media platforms using natural language processing techniques.",
      tech: ["Python", "Machine Learning", "NLP", "Pandas"],
      github: "https://github.com/Vanshikakt-07/NLP-Project",
      demo: "#",
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    },
    {
      id: 2,
      title: "Predictive-Maintenance-System",
      description: "A machine learning system designed to predict equipment failures before they occur, helping to minimize downtime and optimize maintenance schedules.",
      tech: ["Python", "Scikit-Learn", "Data Analysis", "Flask"],
      github: "https://github.com/Kushj17/Predictive-Maintenance-System",
      demo: "#",
      image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"
    }
  ]

  return (
    <div className="projects-page section" style={{ paddingTop: '8rem' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2>My Projects</h2>
          <p style={{ maxWidth: '600px', margin: '0 auto' }}>
            Here are some of the recent projects I've worked on. Each project showcases different skills and technologies I've learned.
          </p>
        </div>

        <div className="projects-grid">
          {projectList.map((project) => (
            <div key={project.id} className="card project-card" style={{ padding: '0', overflow: 'hidden' }}>
              {/* Project Image */}
              <div style={{ height: '200px', overflow: 'hidden' }}>
                <img 
                  src={project.image} 
                  alt={project.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              
              {/* Project Content */}
              <div style={{ padding: '1.5rem' }} className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.description}</p>
                
                <div className="project-tech">
                  {project.tech.map((tech, idx) => (
                    <span key={idx} className="tech-tag">{tech}</span>
                  ))}
                </div>

                <div className="project-link" style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="btn btn-outline"
                    style={{ padding: '0.5rem 1rem', fontSize: '0.875rem', width: '100%' }}
                  >
                    GitHub Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Projects
