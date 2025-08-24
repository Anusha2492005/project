// Authentication and Navigation Functions
let currentUser = null;

// Modal Functions
function showLogin() {
    document.getElementById('loginModal').style.display = 'block';
    closeSignup();
}

function showSignup() {
    document.getElementById('signupModal').style.display = 'block';
    closeLogin();
}

function closeModal() {
    closeLogin();
    closeSignup();
}

function closeLogin() {
    document.getElementById('loginModal').style.display = 'none';
}

function closeSignup() {
    document.getElementById('signupModal').style.display = 'none';
}

// Toggle signup fields based on role
function toggleSignupFields() {
    const role = document.querySelector('input[name="role"]:checked').value;
    const studentFields = document.getElementById('studentFields');
    const facultyFields = document.getElementById('facultyFields');
    
    if (role === 'student') {
        studentFields.style.display = 'block';
        facultyFields.style.display = 'none';
    } else {
        studentFields.style.display = 'none';
        facultyFields.style.display = 'block';
    }
}

// Handle Login
function handleLogin(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const role = formData.get('role');
    const email = event.target.querySelector('input[type="email"]').value;
    
    // Simple validation (in real app, this would be server-side)
    if (email && event.target.querySelector('input[type="password"]').value) {
        currentUser = { email, role };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        if (role === 'student') {
            window.location.href = 'student-dashboard.html';
        } else {
            window.location.href = 'faculty-dashboard.html';
        }
    } else {
        alert('Please fill in all fields');
    }
}

// Handle Signup
function handleSignup(event) {
    event.preventDefault();
    
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }
    
    const role = document.querySelector('input[name="role"]:checked').value;
    const userData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        role: role
    };
    
    if (role === 'student') {
        userData.studentId = document.getElementById('studentId').value;
        userData.department = document.getElementById('department').value;
        userData.year = document.getElementById('year').value;
    } else {
        userData.employeeId = document.getElementById('employeeId').value;
        userData.department = document.getElementById('facultyDepartment').value;
    }
    
    // Store user data (in real app, this would be sent to server)
    localStorage.setItem('userData_' + userData.email, JSON.stringify(userData));
    
    alert('Account created successfully! Please login.');
    closeSignup();
    showLogin();
}

// Check if user is already logged in
function checkAuth() {
    const user = localStorage.getItem('currentUser');
    if (user) {
        currentUser = JSON.parse(user);
        if (currentUser.role === 'student') {
            window.location.href = 'student-dashboard.html';
        } else {
            window.location.href = 'faculty-dashboard.html';
        }
    }
}

// Logout function
function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const loginModal = document.getElementById('loginModal');
    const signupModal = document.getElementById('signupModal');
    
    if (event.target === loginModal) {
        closeLogin();
    }
    if (event.target === signupModal) {
        closeSignup();
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
        checkAuth();
    }
});