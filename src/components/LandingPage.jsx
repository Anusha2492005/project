import React, { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'

const LandingPage = () => {
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [showSignupModal, setShowSignupModal] = useState(false)
  const [signupRole, setSignupRole] = useState('student')
  const [loginData, setLoginData] = useState({ email: '', password: '', role: 'student' })
  const [signupData, setSignupData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student',
    studentId: '',
    studentDepartment: '',
    year: '',
    employeeId: '',
    facultyDepartment: '',
    designation: ''
  })

  const { login, signup, currentUser } = useAuth()

  useEffect(() => {
    // Redirect if already logged in
    if (currentUser) {
      if (currentUser.role === 'student') {
        window.location.href = '/student-dashboard'
      } else {
        window.location.href = '/faculty-dashboard'
      }
    }
  }, [currentUser])

  const showLogin = () => {
    setShowLoginModal(true)
    setShowSignupModal(false)
  }

  const showSignup = () => {
    setShowSignupModal(true)
    setShowLoginModal(false)
  }

  const closeModal = () => {
    setShowLoginModal(false)
    setShowSignupModal(false)
  }

  const handleLogin = (e) => {
    e.preventDefault()
    if (login(loginData.email, loginData.password, loginData.role)) {
      closeModal()
    } else {
      alert('Please fill in all fields')
    }
  }

  const handleSignup = (e) => {
    e.preventDefault()
    
    if (signupData.password !== signupData.confirmPassword) {
      alert('Passwords do not match!')
      return
    }

    const userData = {
      fullName: signupData.fullName,
      email: signupData.email,
      role: signupData.role
    }

    if (signupData.role === 'student') {
      userData.studentId = signupData.studentId
      userData.department = signupData.studentDepartment
      userData.year = signupData.year
    } else {
      userData.employeeId = signupData.employeeId
      userData.department = signupData.facultyDepartment
      userData.designation = signupData.designation
    }

    if (signup(userData)) {
      alert('Account created successfully! Please login.')
      setShowSignupModal(false)
      setShowLoginModal(true)
    }
  }

  const handleModalClick = (e) => {
    if (e.target.classList.contains('modal')) {
      closeModal()
    }
  }

  return (
    <div>
      <div className="landing-page">
        <nav className="navbar">
          <div className="nav-container">
            <div className="logo">
              <i className="fas fa-graduation-cap"></i>
              <span>SkillTracker</span>
            </div>
            <div className="nav-buttons">
              <button className="nav-btn" onClick={showLogin}>Login</button>
              <button className="nav-btn primary" onClick={showSignup}>Sign Up</button>
            </div>
          </div>
        </nav>

        <div className="hero-section">
          <div className="hero-content">
            <h1>Track • Grow • Shine</h1>
            <p>Empower your academic journey and professional growth with our comprehensive skill tracking platform</p>
            <div className="hero-buttons">
              <button className="hero-btn primary" onClick={showSignup}>Get Started</button>
              <button className="hero-btn secondary" onClick={showLogin}>Login</button>
            </div>
          </div>
        </div>
      </div>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="modal" onClick={handleModalClick}>
          <div className="modal-content">
            <span className="close" onClick={closeModal}>&times;</span>
            <h2>Welcome Back</h2>
            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label>Select Role</label>
                <div className="role-selector">
                  <input 
                    type="radio" 
                    id="studentLogin" 
                    name="loginRole" 
                    value="student" 
                    checked={loginData.role === 'student'}
                    onChange={(e) => setLoginData({...loginData, role: e.target.value})}
                  />
                  <label htmlFor="studentLogin">Student</label>
                  <input 
                    type="radio" 
                    id="facultyLogin" 
                    name="loginRole" 
                    value="faculty"
                    checked={loginData.role === 'faculty'}
                    onChange={(e) => setLoginData({...loginData, role: e.target.value})}
                  />
                  <label htmlFor="facultyLogin">Faculty</label>
                </div>
              </div>
              <div className="form-group">
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  value={loginData.email}
                  onChange={(e) => setLoginData({...loginData, email: e.target.value})}
                  required 
                />
              </div>
              <div className="form-group">
                <input 
                  type="password" 
                  placeholder="Password" 
                  value={loginData.password}
                  onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                  required 
                />
              </div>
              <button type="submit" className="form-btn primary">Login</button>
            </form>
            <p className="form-footer">Don't have an account? <a href="#" onClick={showSignup}>Sign up</a></p>
          </div>
        </div>
      )}

      {/* Signup Modal */}
      {showSignupModal && (
        <div className="modal" onClick={handleModalClick}>
          <div className="modal-content">
            <span className="close" onClick={closeModal}>&times;</span>
            <h2>Join SkillTracker</h2>

            <form onSubmit={handleSignup}>
              {/* Role Selection */}
              <div className="form-group">
                <label>Register as</label>
                <div className="role-selector">
                  <input 
                    type="radio" 
                    id="studentSignup" 
                    name="signupRole" 
                    value="student" 
                    checked={signupData.role === 'student'}
                    onChange={(e) => setSignupData({...signupData, role: e.target.value})}
                  />
                  <label htmlFor="studentSignup">Student</label>
                  <input 
                    type="radio" 
                    id="facultySignup" 
                    name="signupRole" 
                    value="faculty"
                    checked={signupData.role === 'faculty'}
                    onChange={(e) => setSignupData({...signupData, role: e.target.value})}
                  />
                  <label htmlFor="facultySignup">Faculty</label>
                </div>
              </div>

              {/* Common Fields */}
              <div className="form-group">
                <input 
                  type="text" 
                  placeholder="Full Name" 
                  value={signupData.fullName}
                  onChange={(e) => setSignupData({...signupData, fullName: e.target.value})}
                  required 
                />
              </div>
              <div className="form-group">
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  value={signupData.email}
                  onChange={(e) => setSignupData({...signupData, email: e.target.value})}
                  required 
                />
              </div>

              {/* Student Fields */}
              {signupData.role === 'student' && (
                <div>
                  <div className="form-group">
                    <input 
                      type="text" 
                      placeholder="Student ID" 
                      value={signupData.studentId}
                      onChange={(e) => setSignupData({...signupData, studentId: e.target.value})}
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <select 
                      value={signupData.studentDepartment}
                      onChange={(e) => setSignupData({...signupData, studentDepartment: e.target.value})}
                      required
                    >
                      <option value="">Select Department</option>
                      <option value="CSE">Computer Science & Engineering</option>
                      <option value="ECE">Electronics & Communication</option>
                      <option value="ME">Mechanical Engineering</option>
                      <option value="CE">Civil Engineering</option>
                      <option value="IT">Information Technology</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <select 
                      value={signupData.year}
                      onChange={(e) => setSignupData({...signupData, year: e.target.value})}
                      required
                    >
                      <option value="">Select Year</option>
                      <option value="1">1st Year</option>
                      <option value="2">2nd Year</option>
                      <option value="3">3rd Year</option>
                      <option value="4">4th Year</option>
                    </select>
                  </div>
                </div>
              )}

              {/* Faculty Fields */}
              {signupData.role === 'faculty' && (
                <div>
                  <div className="form-group">
                    <input 
                      type="text" 
                      placeholder="Employee ID" 
                      value={signupData.employeeId}
                      onChange={(e) => setSignupData({...signupData, employeeId: e.target.value})}
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <select 
                      value={signupData.facultyDepartment}
                      onChange={(e) => setSignupData({...signupData, facultyDepartment: e.target.value})}
                      required
                    >
                      <option value="">Select Department</option>
                      <option value="CSE">Computer Science & Engineering</option>
                      <option value="ECE">Electronics & Communication</option>
                      <option value="ME">Mechanical Engineering</option>
                      <option value="CE">Civil Engineering</option>
                      <option value="IT">Information Technology</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <input 
                      type="text" 
                      placeholder="Designation (e.g., Lecturer, HOD)" 
                      value={signupData.designation}
                      onChange={(e) => setSignupData({...signupData, designation: e.target.value})}
                      required 
                    />
                  </div>
                </div>
              )}

              {/* Password Fields */}
              <div className="form-group">
                <input 
                  type="password" 
                  placeholder="Password" 
                  value={signupData.password}
                  onChange={(e) => setSignupData({...signupData, password: e.target.value})}
                  required 
                />
              </div>
              <div className="form-group">
                <input 
                  type="password" 
                  placeholder="Confirm Password" 
                  value={signupData.confirmPassword}
                  onChange={(e) => setSignupData({...signupData, confirmPassword: e.target.value})}
                  required 
                />
              </div>

              <button type="submit" className="form-btn primary">Create Account</button>
            </form>

            <p className="form-footer">Already have an account? <a href="#" onClick={showLogin}>Login</a></p>
          </div>
        </div>
      )}
    </div>
  )
}

export default LandingPage
