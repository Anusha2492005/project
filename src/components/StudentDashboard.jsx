import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js'
import { Bar, Pie } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement)

const StudentDashboard = () => {
  const [activeSection, setActiveSection] = useState('profile')
  const [skills, setSkills] = useState([])
  const [projects, setProjects] = useState([])
  const [certifications, setCertifications] = useState([])
  const [skillRating, setSkillRating] = useState(1)
  const [profileData, setProfileData] = useState({
    fullName: '',
    studentId: '',
    email: '',
    phone: '',
    department: '',
    year: ''
  })

  const { logout, currentUser } = useAuth()

  useEffect(() => {
    // Load user data from localStorage
    if (currentUser) {
      const userData = localStorage.getItem('userData_' + currentUser.email)
      if (userData) {
        const data = JSON.parse(userData)
        setProfileData({
          fullName: data.fullName || '',
          studentId: data.studentId || '',
          email: data.email || '',
          phone: data.phone || '',
          department: data.department || '',
          year: data.year || ''
        })
      }
    }
  }, [currentUser])

  const showSection = (section) => {
    setActiveSection(section)
  }

  const addSkill = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const newSkill = {
      id: Date.now(),
      category: formData.get('skillCategory'),
      name: formData.get('skillName'),
      level: skillRating
    }
    setSkills([...skills, newSkill])
    e.target.reset()
    setSkillRating(1)
  }

  const addProject = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const newProject = {
      id: Date.now(),
      name: formData.get('projectName'),
      description: formData.get('projectDescription'),
      technologies: formData.get('projectTech'),
      url: formData.get('projectUrl'),
      status: formData.get('projectStatus')
    }
    setProjects([...projects, newProject])
    e.target.reset()
  }

  const addCertification = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const newCert = {
      id: Date.now(),
      name: formData.get('certName'),
      organization: formData.get('certOrg'),
      date: formData.get('certDate'),
      expiry: formData.get('certExpiry'),
      url: formData.get('certUrl')
    }
    setCertifications([...certifications, newCert])
    e.target.reset()
  }

  const generateResume = () => {
    alert('Resume generation feature would be implemented here!')
  }

  const removeSkill = (id) => {
    setSkills(skills.filter(skill => skill.id !== id))
  }

  const removeProject = (id) => {
    setProjects(projects.filter(project => project.id !== id))
  }

  const removeCertification = (id) => {
    setCertifications(certifications.filter(cert => cert.id !== id))
  }

  // Chart data
  const skillsChartData = {
    labels: ['Technical', 'Soft Skills', 'Languages', 'Tools'],
    datasets: [{
      data: [
        skills.filter(s => s.category === 'technical').length,
        skills.filter(s => s.category === 'soft').length,
        skills.filter(s => s.category === 'language').length,
        skills.filter(s => s.category === 'tools').length
      ],
      backgroundColor: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444']
    }]
  }

  const proficiencyChartData = {
    labels: ['Beginner', 'Intermediate', 'Advanced', 'Expert', 'Master'],
    datasets: [{
      label: 'Number of Skills',
      data: [1, 2, 3, 4, 5].map(level => skills.filter(s => s.level === level).length),
      backgroundColor: '#3b82f6'
    }]
  }

  return (
    <div className="dashboard">
      <button className="logout-btn" onClick={logout}>
        <i className="fas fa-sign-out-alt"></i> Logout
      </button>
      
      <div className="dashboard-header">
        <div className="container">
          <h1><i className="fas fa-user-graduate"></i> Student Dashboard</h1>
          <p id="welcomeMessage">Welcome back, {profileData.fullName || 'Student'}!</p>
        </div>
      </div>

      <div className="dashboard-nav">
        <div className="container">
          <div className="nav-tabs">
            <button className={`nav-tab ${activeSection === 'profile' ? 'active' : ''}`} onClick={() => showSection('profile')}>
              <i className="fas fa-user"></i> Profile
            </button>
            <button className={`nav-tab ${activeSection === 'skills' ? 'active' : ''}`} onClick={() => showSection('skills')}>
              <i className="fas fa-cogs"></i> Skills
            </button>
            <button className={`nav-tab ${activeSection === 'projects' ? 'active' : ''}`} onClick={() => showSection('projects')}>
              <i className="fas fa-project-diagram"></i> Projects
            </button>
            <button className={`nav-tab ${activeSection === 'certifications' ? 'active' : ''}`} onClick={() => showSection('certifications')}>
              <i className="fas fa-certificate"></i> Certifications
            </button>
            <button className={`nav-tab ${activeSection === 'analytics' ? 'active' : ''}`} onClick={() => showSection('analytics')}>
              <i className="fas fa-chart-bar"></i> Analytics
            </button>
            <button className={`nav-tab ${activeSection === 'resume' ? 'active' : ''}`} onClick={() => showSection('resume')}>
              <i className="fas fa-file-alt"></i> Resume
            </button>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="container">
          {/* Profile Section */}
          {activeSection === 'profile' && (
            <div className="content-section active">
              <div className="cards-grid">
                <div className="card">
                  <h3><i className="fas fa-user"></i> Personal Information</h3>
                  <form onSubmit={(e) => e.preventDefault()}>
                    <div className="form-group">
                      <label>Full Name</label>
                      <input 
                        type="text" 
                        value={profileData.fullName}
                        onChange={(e) => setProfileData({...profileData, fullName: e.target.value})}
                        placeholder="Your full name" 
                      />
                    </div>
                    <div className="form-group">
                      <label>Student ID</label>
                      <input type="text" value={profileData.studentId} readOnly />
                    </div>
                    <div className="form-group">
                      <label>Email</label>
                      <input type="email" value={profileData.email} readOnly />
                    </div>
                    <div className="form-group">
                      <label>Phone</label>
                      <input 
                        type="tel" 
                        value={profileData.phone}
                        onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                        placeholder="Your phone number" 
                      />
                    </div>
                    <div className="form-group">
                      <label>Department</label>
                      <input type="text" value={profileData.department} readOnly />
                    </div>
                    <div className="form-group">
                      <label>Year</label>
                      <input type="text" value={profileData.year} readOnly />
                    </div>
                    <button type="submit" className="form-btn primary">Update Profile</button>
                  </form>
                </div>

                <div className="card">
                  <h3><i className="fas fa-chart-line"></i> Quick Stats</h3>
                  <div className="stats-grid">
                    <div className="stat-item">
                      <div className="stat-value">{skills.length}</div>
                      <div className="stat-label">Skills Added</div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-value">{projects.length}</div>
                      <div className="stat-label">Projects</div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-value">{certifications.length}</div>
                      <div className="stat-label">Certifications</div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-value">{skills.length > 5 ? 'Yes' : 'No'}</div>
                      <div className="stat-label">Placement Ready</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Skills Section */}
          {activeSection === 'skills' && (
            <div className="content-section active">
              <div className="cards-grid">
                <div className="card">
                  <h3><i className="fas fa-plus"></i> Add New Skill</h3>
                  <form onSubmit={addSkill}>
                    <div className="form-group">
                      <label>Skill Category</label>
                      <select name="skillCategory" required>
                        <option value="">Select Category</option>
                        <option value="technical">Technical Skills</option>
                        <option value="soft">Soft Skills</option>
                        <option value="language">Programming Languages</option>
                        <option value="tools">Tools & Technologies</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Skill Name</label>
                      <input type="text" name="skillName" placeholder="e.g., JavaScript, Communication" required />
                    </div>
                    <div className="form-group">
                      <label>Proficiency Level (1-5)</label>
                      <div className="skill-rating">
                        {[1, 2, 3, 4, 5].map(level => (
                          <span 
                            key={level}
                            className={`star ${skillRating >= level ? 'active' : ''}`}
                            onClick={() => setSkillRating(level)}
                          >
                            ★
                          </span>
                        ))}
                      </div>
                    </div>
                    <button type="submit" className="form-btn primary">Add Skill</button>
                  </form>
                </div>

                <div className="card">
                  <h3><i className="fas fa-list"></i> My Skills</h3>
                  <div className="skills-list">
                    {skills.length === 0 ? (
                      <p className="text-center text-gray">No skills added yet. Start building your profile!</p>
                    ) : (
                      skills.map(skill => (
                        <div key={skill.id} className="skill-item">
                          <div className="skill-info">
                            <strong>{skill.name}</strong>
                            <span className="skill-category">{skill.category}</span>
                            <div className="skill-rating">
                              {[1, 2, 3, 4, 5].map(level => (
                                <span key={level} className={`star ${skill.level >= level ? 'active' : ''}`}>★</span>
                              ))}
                            </div>
                          </div>
                          <button className="remove-btn" onClick={() => removeSkill(skill.id)}>
                            <i className="fas fa-trash"></i>
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Projects Section */}
          {activeSection === 'projects' && (
            <div className="content-section active">
              <div className="cards-grid">
                <div className="card">
                  <h3><i className="fas fa-plus"></i> Add New Project</h3>
                  <form onSubmit={addProject}>
                    <div className="form-group">
                      <label>Project Name</label>
                      <input type="text" name="projectName" placeholder="e.g., E-commerce Website" required />
                    </div>
                    <div className="form-group">
                      <label>Description</label>
                      <textarea name="projectDescription" placeholder="Brief description of your project" required></textarea>
                    </div>
                    <div className="form-group">
                      <label>Technologies Used</label>
                      <input type="text" name="projectTech" placeholder="e.g., React, Node.js, MongoDB" required />
                    </div>
                    <div className="form-group">
                      <label>Project URL (optional)</label>
                      <input type="url" name="projectUrl" placeholder="GitHub or live demo link" />
                    </div>
                    <div className="form-group">
                      <label>Status</label>
                      <select name="projectStatus" required>
                        <option value="">Select Status</option>
                        <option value="completed">Completed</option>
                        <option value="in-progress">In Progress</option>
                        <option value="planned">Planned</option>
                      </select>
                    </div>
                    <button type="submit" className="form-btn primary">Add Project</button>
                  </form>
                </div>

                <div className="card">
                  <h3><i className="fas fa-project-diagram"></i> My Projects</h3>
                  <div className="projects-list">
                    {projects.length === 0 ? (
                      <p className="text-center text-gray">No projects added yet. Showcase your work!</p>
                    ) : (
                      projects.map(project => (
                        <div key={project.id} className="project-item">
                          <div className="project-info">
                            <h4>{project.name}</h4>
                            <p>{project.description}</p>
                            <div className="project-tech">{project.technologies}</div>
                            <div className="project-status">{project.status}</div>
                            {project.url && <a href={project.url} target="_blank" rel="noopener noreferrer">View Project</a>}
                          </div>
                          <button className="remove-btn" onClick={() => removeProject(project.id)}>
                            <i className="fas fa-trash"></i>
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Certifications Section */}
          {activeSection === 'certifications' && (
            <div className="content-section active">
              <div className="cards-grid">
                <div className="card">
                  <h3><i className="fas fa-plus"></i> Add Certification</h3>
                  <form onSubmit={addCertification}>
                    <div className="form-group">
                      <label>Certification Name</label>
                      <input type="text" name="certName" placeholder="e.g., AWS Cloud Practitioner" required />
                    </div>
                    <div className="form-group">
                      <label>Issuing Organization</label>
                      <input type="text" name="certOrg" placeholder="e.g., Amazon Web Services" required />
                    </div>
                    <div className="form-group">
                      <label>Issue Date</label>
                      <input type="date" name="certDate" required />
                    </div>
                    <div className="form-group">
                      <label>Expiry Date (optional)</label>
                      <input type="date" name="certExpiry" />
                    </div>
                    <div className="form-group">
                      <label>Credential URL (optional)</label>
                      <input type="url" name="certUrl" placeholder="Verification link" />
                    </div>
                    <button type="submit" className="form-btn primary">Add Certification</button>
                  </form>
                </div>

                <div className="card">
                  <h3><i className="fas fa-award"></i> My Certifications</h3>
                  <div className="certifications-list">
                    {certifications.length === 0 ? (
                      <p className="text-center text-gray">No certifications added yet. Add your achievements!</p>
                    ) : (
                      certifications.map(cert => (
                        <div key={cert.id} className="cert-item">
                          <div className="cert-info">
                            <h4>{cert.name}</h4>
                            <p>{cert.organization}</p>
                            <div className="cert-date">Issued: {cert.date}</div>
                            {cert.expiry && <div className="cert-expiry">Expires: {cert.expiry}</div>}
                            {cert.url && <a href={cert.url} target="_blank" rel="noopener noreferrer">Verify</a>}
                          </div>
                          <button className="remove-btn" onClick={() => removeCertification(cert.id)}>
                            <i className="fas fa-trash"></i>
                          </button>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Analytics Section */}
          {activeSection === 'analytics' && (
            <div className="content-section active">
              <div className="cards-grid">
                <div className="card">
                  <h3><i className="fas fa-chart-pie"></i> Skills Distribution</h3>
                  {skills.length > 0 ? (
                    <Pie data={skillsChartData} />
                  ) : (
                    <p className="text-center text-gray">Add skills to see analytics</p>
                  )}
                </div>

                <div className="card">
                  <h3><i className="fas fa-chart-bar"></i> Proficiency Levels</h3>
                  {skills.length > 0 ? (
                    <Bar data={proficiencyChartData} />
                  ) : (
                    <p className="text-center text-gray">Add skills to see analytics</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Resume Section */}
          {activeSection === 'resume' && (
            <div className="content-section active">
              <div className="card">
                <h3><i className="fas fa-file-alt"></i> Auto-Generated Resume</h3>
                <p>Generate a professional resume based on your profile information.</p>
                <button className="form-btn primary" onClick={generateResume}>
                  <i className="fas fa-download"></i> Generate & Download Resume
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default StudentDashboard
