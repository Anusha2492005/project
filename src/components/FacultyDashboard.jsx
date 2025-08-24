import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement } from 'chart.js'
import { Bar, Pie } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement)

const FacultyDashboard = () => {
  const [activeSection, setActiveSection] = useState('overview')
  const [students, setStudents] = useState([])
  const [filteredStudents, setFilteredStudents] = useState([])
  const [filters, setFilters] = useState({
    search: '',
    department: '',
    year: '',
    skill: ''
  })
  const [placementCriteria, setPlacementCriteria] = useState({
    minSkills: 5,
    requiredSkills: '',
    minProjects: 2,
    department: '',
    year: ''
  })

  const { logout, currentUser } = useAuth()

  useEffect(() => {
    // Load mock student data
    const mockStudents = [
      {
        id: 1,
        name: 'John Doe',
        email: 'john@example.com',
        department: 'CSE',
        year: '3',
        skills: ['JavaScript', 'React', 'Node.js'],
        projects: 3,
        certifications: 2
      },
      {
        id: 2,
        name: 'Jane Smith',
        email: 'jane@example.com',
        department: 'IT',
        year: '4',
        skills: ['Python', 'Django', 'Machine Learning'],
        projects: 4,
        certifications: 3
      },
      {
        id: 3,
        name: 'Bob Johnson',
        email: 'bob@example.com',
        department: 'ECE',
        year: '2',
        skills: ['C++', 'Arduino', 'Circuit Design'],
        projects: 2,
        certifications: 1
      }
    ]
    setStudents(mockStudents)
    setFilteredStudents(mockStudents)
  }, [])

  const showFacultySection = (section) => {
    setActiveSection(section)
  }

  const applyFilters = () => {
    let filtered = students.filter(student => {
      const matchesSearch = student.name.toLowerCase().includes(filters.search.toLowerCase()) ||
                           student.email.toLowerCase().includes(filters.search.toLowerCase())
      const matchesDepartment = !filters.department || student.department === filters.department
      const matchesYear = !filters.year || student.year === filters.year
      const matchesSkill = !filters.skill || student.skills.some(skill => 
        skill.toLowerCase().includes(filters.skill.toLowerCase())
      )

      return matchesSearch && matchesDepartment && matchesYear && matchesSkill
    })
    setFilteredStudents(filtered)
  }

  const findQualifiedCandidates = () => {
    const qualified = students.filter(student => {
      const hasMinSkills = student.skills.length >= placementCriteria.minSkills
      const hasMinProjects = student.projects >= placementCriteria.minProjects
      const matchesDepartment = !placementCriteria.department || student.department === placementCriteria.department
      const matchesYear = !placementCriteria.year || student.year === placementCriteria.year
      
      let hasRequiredSkills = true
      if (placementCriteria.requiredSkills) {
        const required = placementCriteria.requiredSkills.split(',').map(s => s.trim().toLowerCase())
        hasRequiredSkills = required.some(skill => 
          student.skills.some(studentSkill => studentSkill.toLowerCase().includes(skill))
        )
      }

      return hasMinSkills && hasMinProjects && matchesDepartment && matchesYear && hasRequiredSkills
    })
    
    setFilteredStudents(qualified)
    alert(`Found ${qualified.length} qualified candidates`)
  }

  const generateReport = (type) => {
    alert(`${type.charAt(0).toUpperCase() + type.slice(1)} report would be generated here!`)
  }

  // Chart data
  const departmentChartData = {
    labels: ['CSE', 'IT', 'ECE', 'ME', 'CE'],
    datasets: [{
      label: 'Number of Students',
      data: [
        students.filter(s => s.department === 'CSE').length,
        students.filter(s => s.department === 'IT').length,
        students.filter(s => s.department === 'ECE').length,
        students.filter(s => s.department === 'ME').length,
        students.filter(s => s.department === 'CE').length
      ],
      backgroundColor: '#3b82f6'
    }]
  }

  const totalStudents = students.length
  const activeStudents = students.length
  const avgSkills = students.length > 0 ? Math.round(students.reduce((sum, s) => sum + s.skills.length, 0) / students.length) : 0
  const placementReady = students.filter(s => s.skills.length >= 5 && s.projects >= 2).length

  return (
    <div className="dashboard">
      <button className="logout-btn" onClick={logout}>
        <i className="fas fa-sign-out-alt"></i> Logout
      </button>
      
      <div className="dashboard-header" style={{background: 'linear-gradient(135deg, #059669, #10b981)'}}>
        <div className="container">
          <h1><i className="fas fa-chalkboard-teacher"></i> Faculty Dashboard</h1>
          <p>Welcome back, Faculty!</p>
        </div>
      </div>

      <div className="dashboard-nav">
        <div className="container">
          <div className="nav-tabs">
            <button className={`nav-tab ${activeSection === 'overview' ? 'active' : ''}`} onClick={() => showFacultySection('overview')}>
              <i className="fas fa-chart-pie"></i> Overview
            </button>
            <button className={`nav-tab ${activeSection === 'students' ? 'active' : ''}`} onClick={() => showFacultySection('students')}>
              <i className="fas fa-users"></i> Students
            </button>
            <button className={`nav-tab ${activeSection === 'placement' ? 'active' : ''}`} onClick={() => showFacultySection('placement')}>
              <i className="fas fa-briefcase"></i> Placement Analysis
            </button>
            <button className={`nav-tab ${activeSection === 'reports' ? 'active' : ''}`} onClick={() => showFacultySection('reports')}>
              <i className="fas fa-file-chart"></i> Reports
            </button>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="container">
          {/* Overview Section */}
          {activeSection === 'overview' && (
            <div className="content-section active">
              <div className="cards-grid">
                <div className="card">
                  <h3><i className="fas fa-users"></i> Student Statistics</h3>
                  <div className="stats-grid">
                    <div className="stat-item">
                      <div className="stat-value">{totalStudents}</div>
                      <div className="stat-label">Total Students</div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-value">{activeStudents}</div>
                      <div className="stat-label">Active Students</div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-value">{avgSkills}</div>
                      <div className="stat-label">Avg Skills per Student</div>
                    </div>
                    <div className="stat-item">
                      <div className="stat-value">{placementReady}</div>
                      <div className="stat-label">Placement Ready</div>
                    </div>
                  </div>
                </div>

                <div className="card">
                  <h3><i className="fas fa-chart-bar"></i> Department Overview</h3>
                  {students.length > 0 ? (
                    <Bar data={departmentChartData} />
                  ) : (
                    <p className="text-center text-gray">Loading student data...</p>
                  )}
                </div>

                <div className="card">
                  <h3><i className="fas fa-trophy"></i> Top Performing Students</h3>
                  <div>
                    {students
                      .sort((a, b) => (b.skills.length + b.projects) - (a.skills.length + a.projects))
                      .slice(0, 5)
                      .map(student => (
                        <div key={student.id} className="student-item">
                          <div className="student-info">
                            <strong>{student.name}</strong>
                            <span>{student.department} - Year {student.year}</span>
                            <div>Skills: {student.skills.length} | Projects: {student.projects}</div>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>

                <div className="card">
                  <h3><i className="fas fa-bell"></i> Recent Activities</h3>
                  <div>
                    <div className="activity-item">
                      <i className="fas fa-user-plus"></i>
                      <span>New students registered: <strong>3</strong></span>
                    </div>
                    <div className="activity-item">
                      <i className="fas fa-cogs"></i>
                      <span>Skills added this week: <strong>25</strong></span>
                    </div>
                    <div className="activity-item">
                      <i className="fas fa-project-diagram"></i>
                      <span>New projects uploaded: <strong>12</strong></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Students Section */}
          {activeSection === 'students' && (
            <div className="content-section active">
              <div className="card">
                <h3><i className="fas fa-search"></i> Search & Filter Students</h3>
                <div className="search-filters">
                  <div className="form-group">
                    <input 
                      type="text" 
                      placeholder="Search by name or email..." 
                      value={filters.search}
                      onChange={(e) => setFilters({...filters, search: e.target.value})}
                      style={{width: '100%'}} 
                    />
                  </div>
                  <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1rem'}}>
                    <div className="form-group">
                      <select 
                        value={filters.department}
                        onChange={(e) => setFilters({...filters, department: e.target.value})}
                      >
                        <option value="">All Departments</option>
                        <option value="CSE">Computer Science & Engineering</option>
                        <option value="ECE">Electronics & Communication</option>
                        <option value="ME">Mechanical Engineering</option>
                        <option value="CE">Civil Engineering</option>
                        <option value="IT">Information Technology</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <select 
                        value={filters.year}
                        onChange={(e) => setFilters({...filters, year: e.target.value})}
                      >
                        <option value="">All Years</option>
                        <option value="1">1st Year</option>
                        <option value="2">2nd Year</option>
                        <option value="3">3rd Year</option>
                        <option value="4">4th Year</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <select 
                        value={filters.skill}
                        onChange={(e) => setFilters({...filters, skill: e.target.value})}
                      >
                        <option value="">All Skills</option>
                        <option value="javascript">JavaScript</option>
                        <option value="python">Python</option>
                        <option value="java">Java</option>
                        <option value="react">React</option>
                        <option value="nodejs">Node.js</option>
                      </select>
                    </div>
                  </div>
                  <button className="form-btn primary" onClick={applyFilters} style={{marginTop: '1rem'}}>
                    <i className="fas fa-filter"></i> Apply Filters
                  </button>
                </div>
              </div>

              <div className="card">
                <h3><i className="fas fa-users"></i> Students List</h3>
                <div className="students-list">
                  {filteredStudents.length === 0 ? (
                    <p className="text-center text-gray">No students found matching the criteria</p>
                  ) : (
                    filteredStudents.map(student => (
                      <div key={student.id} className="student-item">
                        <div className="student-info">
                          <h4>{student.name}</h4>
                          <p>{student.email}</p>
                          <div className="student-details">
                            <span>{student.department} - Year {student.year}</span>
                            <span>Skills: {student.skills.join(', ')}</span>
                            <span>Projects: {student.projects} | Certifications: {student.certifications}</span>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Placement Analysis Section */}
          {activeSection === 'placement' && (
            <div className="content-section active">
              <div className="cards-grid">
                <div className="card">
                  <h3><i className="fas fa-filter"></i> Set Placement Criteria</h3>
                  <form onSubmit={(e) => e.preventDefault()}>
                    <div className="form-group">
                      <label>Minimum Skills Required</label>
                      <input 
                        type="number" 
                        min="1" 
                        value={placementCriteria.minSkills}
                        onChange={(e) => setPlacementCriteria({...placementCriteria, minSkills: parseInt(e.target.value)})}
                      />
                    </div>
                    <div className="form-group">
                      <label>Required Skills (comma-separated)</label>
                      <input 
                        type="text" 
                        placeholder="e.g., JavaScript, React, Node.js"
                        value={placementCriteria.requiredSkills}
                        onChange={(e) => setPlacementCriteria({...placementCriteria, requiredSkills: e.target.value})}
                      />
                    </div>
                    <div className="form-group">
                      <label>Minimum Projects</label>
                      <input 
                        type="number" 
                        min="0"
                        value={placementCriteria.minProjects}
                        onChange={(e) => setPlacementCriteria({...placementCriteria, minProjects: parseInt(e.target.value)})}
                      />
                    </div>
                    <div className="form-group">
                      <label>Department Filter</label>
                      <select 
                        value={placementCriteria.department}
                        onChange={(e) => setPlacementCriteria({...placementCriteria, department: e.target.value})}
                      >
                        <option value="">All Departments</option>
                        <option value="CSE">Computer Science & Engineering</option>
                        <option value="ECE">Electronics & Communication</option>
                        <option value="ME">Mechanical Engineering</option>
                        <option value="CE">Civil Engineering</option>
                        <option value="IT">Information Technology</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label>Year Filter</label>
                      <select 
                        value={placementCriteria.year}
                        onChange={(e) => setPlacementCriteria({...placementCriteria, year: e.target.value})}
                      >
                        <option value="">All Years</option>
                        <option value="1">1st Year</option>
                        <option value="2">2nd Year</option>
                        <option value="3">3rd Year</option>
                        <option value="4">4th Year</option>
                      </select>
                    </div>
                    <button type="button" className="form-btn primary" onClick={findQualifiedCandidates}>
                      <i className="fas fa-search"></i> Find Qualified Candidates
                    </button>
                  </form>
                </div>

                <div className="card">
                  <h3><i className="fas fa-users"></i> Qualified Candidates</h3>
                  <div>
                    {filteredStudents.length === 0 ? (
                      <p className="text-center text-gray">Use filters to find qualified candidates</p>
                    ) : (
                      filteredStudents.map(student => (
                        <div key={student.id} className="student-item">
                          <div className="student-info">
                            <h4>{student.name}</h4>
                            <p>{student.email}</p>
                            <div className="student-details">
                              <span>{student.department} - Year {student.year}</span>
                              <span>Skills: {student.skills.length} | Projects: {student.projects}</span>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Reports Section */}
          {activeSection === 'reports' && (
            <div className="content-section active">
              <div className="cards-grid">
                <div className="card">
                  <h3><i className="fas fa-download"></i> Generate Reports</h3>
                  <div className="report-options">
                    <button className="form-btn secondary" onClick={() => generateReport('skills')} style={{margin: '0.5rem', width: 'auto'}}>
                      <i className="fas fa-cogs"></i> Skills Report
                    </button>
                    <button className="form-btn secondary" onClick={() => generateReport('students')} style={{margin: '0.5rem', width: 'auto'}}>
                      <i className="fas fa-users"></i> Students Report
                    </button>
                    <button className="form-btn secondary" onClick={() => generateReport('placement')} style={{margin: '0.5rem', width: 'auto'}}>
                      <i className="fas fa-briefcase"></i> Placement Report
                    </button>
                    <button className="form-btn secondary" onClick={() => generateReport('department')} style={{margin: '0.5rem', width: 'auto'}}>
                      <i className="fas fa-building"></i> Department Report
                    </button>
                  </div>
                </div>

                <div className="card">
                  <h3><i className="fas fa-calendar-alt"></i> Activity Timeline</h3>
                  <div>
                    <div className="timeline-item">
                      <div className="timeline-date">Today</div>
                      <div className="timeline-content">
                        <p><strong>3</strong> new students registered</p>
                        <p><strong>7</strong> skills were added</p>
                        <p><strong>2</strong> projects were uploaded</p>
                      </div>
                    </div>
                    <div className="timeline-item">
                      <div className="timeline-date">Yesterday</div>
                      <div className="timeline-content">
                        <p><strong>5</strong> certifications were added</p>
                        <p><strong>12</strong> profile updates</p>
                      </div>
                    </div>
                    <div className="timeline-item">
                      <div className="timeline-date">This Week</div>
                      <div className="timeline-content">
                        <p><strong>25</strong> new registrations</p>
                        <p><strong>134</strong> skills added</p>
                        <p><strong>67</strong> projects uploaded</p>
                        <p><strong>45</strong> certifications added</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default FacultyDashboard
