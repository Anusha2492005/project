// Faculty Dashboard Functionality
let allStudentsData = [];
let filteredStudents = [];

// Initialize Faculty Dashboard
document.addEventListener('DOMContentLoaded', function() {
    checkFacultyAuth();
    loadFacultyData();
    initializeFacultyCharts();
    loadStudentsData();
});

function checkFacultyAuth() {
    const user = localStorage.getItem('currentUser');
    if (!user) {
        window.location.href = 'index.html';
        return;
    }
    
    const currentUser = JSON.parse(user);
    if (currentUser.role !== 'faculty') {
        window.location.href = 'index.html';
        return;
    }
    
    document.getElementById('welcomeMessage').textContent = `Welcome back, ${currentUser.email}!`;
}

function loadFacultyData() {
    // Generate sample data for demonstration
    const sampleData = generateSampleData();
    updateFacultyStats(sampleData);
}

function generateSampleData() {
    // This would normally come from a database
    return {
        totalStudents: 156,
        activeStudents: 142,
        avgSkills: 8.5,
        placementReady: 89,
        departments: {
            'CSE': 45,
            'ECE': 32,
            'ME': 28,
            'CE': 25,
            'IT': 26
        },
        topStudents: [
            { name: 'John Doe', score: 95, department: 'CSE', skills: 12 },
            { name: 'Jane Smith', score: 92, department: 'IT', skills: 11 },
            { name: 'Mike Johnson', score: 90, department: 'ECE', skills: 10 },
            { name: 'Sarah Wilson', score: 88, department: 'CSE', skills: 9 },
            { name: 'Tom Brown', score: 86, department: 'ME', skills: 8 }
        ]
    };
}

function updateFacultyStats(data) {
    document.getElementById('totalStudents').textContent = data.totalStudents;
    document.getElementById('activeStudents').textContent = data.activeStudents;
    document.getElementById('avgSkills').textContent = data.avgSkills;
    document.getElementById('placementReady').textContent = data.placementReady;
    
    // Update top students
    const topStudentsHTML = data.topStudents.map((student, index) => `
        <div class="student-item" style="display: flex; justify-content: space-between; align-items: center; padding: 0.5rem 0; border-bottom: 1px solid #e5e7eb;">
            <div>
                <div style="font-weight: 500;">${index + 1}. ${student.name}</div>
                <div style="font-size: 0.85rem; color: #64748b;">${student.department} • ${student.skills} skills</div>
            </div>
            <div style="font-weight: bold; color: #059669;">${student.score}%</div>
        </div>
    `).join('');
    
    document.getElementById('topStudents').innerHTML = topStudentsHTML;
}

// Navigation Functions
function showFacultySection(sectionId) {
    // Hide all sections
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => section.classList.remove('active'));
    
    // Remove active class from all tabs
    const tabs = document.querySelectorAll('.nav-tab');
    tabs.forEach(tab => tab.classList.remove('active'));
    
    // Show selected section
    document.getElementById(sectionId).classList.add('active');
    
    // Add active class to clicked tab
    event.target.classList.add('active');
    
    // Update charts if needed
    if (sectionId === 'placement') {
        updatePlacementCharts();
    }
}

// Charts Initialization
function initializeFacultyCharts() {
    // Department Distribution Chart
    const deptCtx = document.getElementById('departmentChart').getContext('2d');
    window.departmentChart = new Chart(deptCtx, {
        type: 'doughnut',
        data: {
            labels: ['CSE', 'ECE', 'ME', 'CE', 'IT'],
            datasets: [{
                data: [45, 32, 28, 25, 26],
                backgroundColor: ['#059669', '#10b981', '#34d399', '#6ee7b7', '#a7f3d0']
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
    
    // Placement Readiness Chart
    const placementCtx = document.getElementById('placementChart').getContext('2d');
    window.placementChart = new Chart(placementCtx, {
        type: 'pie',
        data: {
            labels: ['Highly Ready (80-100%)', 'Ready (60-79%)', 'Developing (40-59%)', 'Needs Work (0-39%)'],
            datasets: [{
                data: [35, 45, 25, 15],
                backgroundColor: ['#059669', '#34d399', '#fbbf24', '#ef4444']
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
    
    // Skills Analysis Chart
    const skillsCtx = document.getElementById('skillsAnalysisChart').getContext('2d');
    window.skillsAnalysisChart = new Chart(skillsCtx, {
        type: 'bar',
        data: {
            labels: ['JavaScript', 'Python', 'Java', 'React', 'Node.js', 'HTML/CSS', 'SQL'],
            datasets: [{
                label: 'Students with Skill',
                data: [89, 76, 65, 58, 45, 92, 71],
                backgroundColor: '#059669'
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        stepSize: 10
                    }
                }
            }
        }
    });
}

// Students Data Management
function loadStudentsData() {
    // Generate sample student data for demonstration
    allStudentsData = generateSampleStudents();
    filteredStudents = [...allStudentsData];
    displayStudents();
}

function generateSampleStudents() {
    const departments = ['CSE', 'ECE', 'ME', 'CE', 'IT'];
    const skills = ['JavaScript', 'Python', 'Java', 'React', 'Node.js', 'HTML/CSS', 'SQL', 'Machine Learning', 'Data Science'];
    const names = ['John Doe', 'Jane Smith', 'Mike Johnson', 'Sarah Wilson', 'Tom Brown', 'Lisa Davis', 'David Clark', 'Emma Taylor'];
    
    return Array.from({ length: 50 }, (_, i) => ({
        id: i + 1,
        name: names[Math.floor(Math.random() * names.length)] + ` ${i + 1}`,
        email: `student${i + 1}@university.edu`,
        department: departments[Math.floor(Math.random() * departments.length)],
        year: Math.floor(Math.random() * 4) + 1,
        skills: Array.from({ length: Math.floor(Math.random() * 6) + 3 }, () => skills[Math.floor(Math.random() * skills.length)]),
        projects: Math.floor(Math.random() * 5) + 1,
        certifications: Math.floor(Math.random() * 4),
        placementScore: Math.floor(Math.random() * 40) + 60
    }));
}

function displayStudents() {
    const studentsList = document.getElementById('studentsList');
    
    if (filteredStudents.length === 0) {
        studentsList.innerHTML = '<p class="text-center text-gray">No students found matching your criteria.</p>';
        return;
    }
    
    const studentsHTML = filteredStudents.map(student => `
        <div class="student-card" style="background: #f8fafc; padding: 1rem; border-radius: 8px; margin-bottom: 1rem; border-left: 4px solid #059669;">
            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                <div style="flex: 1;">
                    <h4 style="margin: 0 0 0.5rem 0; color: #1e293b;">${student.name}</h4>
                    <p style="margin: 0 0 0.25rem 0; color: #64748b; font-size: 0.9rem;">
                        <i class="fas fa-envelope"></i> ${student.email}
                    </p>
                    <p style="margin: 0 0 0.25rem 0; color: #64748b; font-size: 0.9rem;">
                        <i class="fas fa-graduation-cap"></i> ${student.department} - ${student.year}${student.year === 1 ? 'st' : student.year === 2 ? 'nd' : student.year === 3 ? 'rd' : 'th'} Year
                    </p>
                    <p style="margin: 0 0 0.25rem 0; color: #64748b; font-size: 0.9rem;">
                        <i class="fas fa-cogs"></i> ${student.skills.slice(0, 3).join(', ')}${student.skills.length > 3 ? '...' : ''}
                    </p>
                    <p style="margin: 0; color: #64748b; font-size: 0.9rem;">
                        <i class="fas fa-project-diagram"></i> ${student.projects} projects • 
                        <i class="fas fa-certificate"></i> ${student.certifications} certifications
                    </p>
                </div>
                <div style="text-align: center;">
                    <div style="background: ${student.placementScore >= 80 ? '#059669' : student.placementScore >= 60 ? '#fbbf24' : '#ef4444'}; color: white; padding: 0.5rem; border-radius: 50px; font-weight: bold; font-size: 0.9rem;">
                        ${student.placementScore}%
                    </div>
                    <div style="font-size: 0.8rem; color: #64748b; margin-top: 0.25rem;">Ready Score</div>
                </div>
            </div>
        </div>
    `).join('');
    
    studentsList.innerHTML = studentsHTML;
}

// Filter Functions
function applyFilters() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const departmentFilter = document.getElementById('departmentFilter').value;
    const yearFilter = document.getElementById('yearFilter').value;
    const skillFilter = document.getElementById('skillFilter').value.toLowerCase();
    
    filteredStudents = allStudentsData.filter(student => {
        const matchesSearch = student.name.toLowerCase().includes(searchTerm) || 
                            student.email.toLowerCase().includes(searchTerm);
        const matchesDepartment = !departmentFilter || student.department === departmentFilter;
        const matchesYear = !yearFilter || student.year.toString() === yearFilter;
        const matchesSkill = !skillFilter || student.skills.some(skill => skill.toLowerCase().includes(skillFilter));
        
        return matchesSearch && matchesDepartment && matchesYear && matchesSkill;
    });
    
    displayStudents();
}

// Placement Analysis Functions
function updateScoreLabel(value) {
    document.getElementById('scoreLabel').textContent = value + '%';
}

function applyPlacementFilters() {
    const minScore = parseInt(document.getElementById('minScore').value);
    const requiredSkills = document.getElementById('requiredSkills').value.toLowerCase().split(',').map(s => s.trim()).filter(s => s);
    const minProjects = parseInt(document.getElementById('minProjects').value);
    
    const qualifiedStudents = allStudentsData.filter(student => {
        const meetsScore = student.placementScore >= minScore;
        const meetsProjects = student.projects >= minProjects;
        const hasRequiredSkills = requiredSkills.length === 0 || 
                                requiredSkills.every(skill => 
                                    student.skills.some(studentSkill => 
                                        studentSkill.toLowerCase().includes(skill)
                                    )
                                );
        
        return meetsScore && meetsProjects && hasRequiredSkills;
    });
    
    displayQualifiedCandidates(qualifiedStudents);
}

function displayQualifiedCandidates(candidates) {
    const candidatesDiv = document.getElementById('qualifiedCandidates');
    
    if (candidates.length === 0) {
        candidatesDiv.innerHTML = '<p class="text-center text-gray">No candidates match your criteria. Try adjusting the filters.</p>';
        return;
    }
    
    const candidatesHTML = `
        <div style="margin-bottom: 1rem; font-weight: 500; color: #059669;">
            Found ${candidates.length} qualified candidates
        </div>
        ${candidates.map(candidate => `
            <div style="background: #f0fdf4; padding: 0.75rem; border-radius: 6px; margin-bottom: 0.5rem; border: 1px solid #bbf7d0;">
                <div style="display: flex; justify-content: between; align-items: center;">
                    <div style="flex: 1;">
                        <strong>${candidate.name}</strong> (${candidate.department})
                        <br>
                        <small style="color: #059669;">
                            Score: ${candidate.placementScore}% • 
                            Projects: ${candidate.projects} • 
                            Skills: ${candidate.skills.slice(0, 2).join(', ')}
                        </small>
                    </div>
                </div>
            </div>
        `).join('')}
    `;
    
    candidatesDiv.innerHTML = candidatesHTML;
}

function updatePlacementCharts() {
    // Update charts with current data
    if (window.placementChart) {
        window.placementChart.update();
    }
    if (window.skillsAnalysisChart) {
        window.skillsAnalysisChart.update();
    }
}

// Report Generation
function generateReport(type) {
    let reportContent = '';
    const currentDate = new Date().toLocaleDateString();
    
    switch (type) {
        case 'skills':
            reportContent = generateSkillsReport();
            break;
        case 'students':
            reportContent = generateStudentsReport();
            break;
        case 'placement':
            reportContent = generatePlacementReport();
            break;
        case 'department':
            reportContent = generateDepartmentReport();
            break;
    }
    
    // Create and download report
    const reportHTML = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>${type.charAt(0).toUpperCase() + type.slice(1)} Report - ${currentDate}</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 2rem; }
                .header { text-align: center; border-bottom: 2px solid #059669; padding-bottom: 1rem; }
                .content { margin: 2rem 0; }
                table { width: 100%; border-collapse: collapse; margin: 1rem 0; }
                th, td { border: 1px solid #ddd; padding: 0.5rem; text-align: left; }
                th { background-color: #f8fafc; }
                .stat { display: inline-block; margin: 1rem; text-align: center; }
                .stat-value { font-size: 2rem; font-weight: bold; color: #059669; }
            </style>
        </head>
        <body>
            <div class="header">
                <h1>${type.charAt(0).toUpperCase() + type.slice(1)} Report</h1>
                <p>Generated on: ${currentDate}</p>
            </div>
            <div class="content">
                ${reportContent}
            </div>
        </body>
        </html>
    `;
    
    const blob = new Blob([reportHTML], { type: 'text/html' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${type}_report_${currentDate.replace(/\//g, '-')}.html`;
    a.click();
    window.URL.revokeObjectURL(url);
}

function generateSkillsReport() {
    return `
        <h2>Skills Overview</h2>
        <div class="stats">
            <div class="stat">
                <div class="stat-value">1,247</div>
                <div>Total Skills Recorded</div>
            </div>
            <div class="stat">
                <div class="stat-value">27</div>
                <div>Unique Skills</div>
            </div>
            <div class="stat">
                <div class="stat-value">8.2</div>
                <div>Average Skills per Student</div>
            </div>
        </div>
        <h3>Most Popular Skills</h3>
        <table>
            <tr><th>Skill</th><th>Students</th><th>Percentage</th></tr>
            <tr><td>JavaScript</td><td>89</td><td>67%</td></tr>
            <tr><td>Python</td><td>76</td><td>58%</td></tr>
            <tr><td>Java</td><td>65</td><td>49%</td></tr>
            <tr><td>React</td><td>58</td><td>44%</td></tr>
            <tr><td>Node.js</td><td>45</td><td>34%</td></tr>
        </table>
    `;
}

function generateStudentsReport() {
    return `
        <h2>Student Statistics</h2>
        <div class="stats">
            <div class="stat">
                <div class="stat-value">156</div>
                <div>Total Students</div>
            </div>
            <div class="stat">
                <div class="stat-value">142</div>
                <div>Active Students</div>
            </div>
            <div class="stat">
                <div class="stat-value">89</div>
                <div>Placement Ready</div>
            </div>
        </div>
        <h3>Department Distribution</h3>
        <table>
            <tr><th>Department</th><th>Students</th><th>Active</th><th>Avg Score</th></tr>
            <tr><td>CSE</td><td>45</td><td>42</td><td>82%</td></tr>
            <tr><td>IT</td><td>32</td><td>30</td><td>79%</td></tr>
            <tr><td>ECE</td><td>28</td><td>26</td><td>76%</td></tr>
            <tr><td>ME</td><td>26</td><td>24</td><td>73%</td></tr>
            <tr><td>CE</td><td>25</td><td>20</td><td>71%</td></tr>
        </table>
    `;
}

function generatePlacementReport() {
    return `
        <h2>Placement Readiness Analysis</h2>
        <div class="stats">
            <div class="stat">
                <div class="stat-value">89</div>
                <div>Students Ready (>60%)</div>
            </div>
            <div class="stat">
                <div class="stat-value">35</div>
                <div>Highly Ready (>80%)</div>
            </div>
            <div class="stat">
                <div class="stat-value">78%</div>
                <div>Average Readiness Score</div>
            </div>
        </div>
        <h3>Readiness by Department</h3>
        <table>
            <tr><th>Department</th><th>Avg Score</th><th>Ready Students</th><th>Top Performers</th></tr>
            <tr><td>CSE</td><td>82%</td><td>38/45</td><td>18</td></tr>
            <tr><td>IT</td><td>79%</td><td>28/32</td><td>12</td></tr>
            <tr><td>ECE</td><td>76%</td><td>22/28</td><td>8</td></tr>
            <tr><td>ME</td><td>73%</td><td>18/26</td><td>6</td></tr>
            <tr><td>CE</td><td>71%</td><td>15/25</td><td>4</td></tr>
        </table>
    `;
}

function generateDepartmentReport() {
    return `
        <h2>Department Performance Analysis</h2>
        <h3>Computer Science & Engineering</h3>
        <p>Leading department with 45 students and highest placement readiness score of 82%.</p>
        <ul>
            <li>Most popular skills: JavaScript (40/45), Python (35/45), React (28/45)</li>
            <li>Average projects per student: 3.2</li>
            <li>Average certifications: 2.1</li>
        </ul>
        
        <h3>Information Technology</h3>
        <p>Strong performance with 32 students and 79% average readiness score.</p>
        <ul>
            <li>Most popular skills: Java (25/32), SQL (22/32), Python (20/32)</li>
            <li>Average projects per student: 2.8</li>
            <li>Average certifications: 1.9</li>
        </ul>
        
        <h3>Electronics & Communication Engineering</h3>
        <p>26 students with focus on embedded systems and IoT projects.</p>
        <ul>
            <li>Most popular skills: C/C++ (20/28), Python (15/28), Arduino (12/28)</li>
            <li>Average projects per student: 2.4</li>
            <li>Average certifications: 1.5</li>
        </ul>
    `;
}

// Additional CSS for faculty dashboard
const facultyCSS = `
    .activity-item {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.5rem 0;
        border-bottom: 1px solid #e5e7eb;
    }
    .activity-item:last-child {
        border-bottom: none;
    }
    .activity-item i {
        color: #059669;
        width: 20px;
    }
    .report-options button {
        margin: 0.5rem 0.25rem;
    }
    .search-filters {
        background: #f8fafc;
        padding: 1rem;
        border-radius: 8px;
        margin-bottom: 1rem;
    }
    .timeline-item {
        border-left: 2px solid #059669;
        padding-left: 1rem;
        margin-bottom: 1rem;
    }
    .timeline-date {
        font-weight: bold;
        color: #059669;
        margin-bottom: 0.5rem;
    }
    .timeline-content p {
        margin: 0.25rem 0;
        color: #64748b;
    }
`;

// Add faculty-specific CSS
const style = document.createElement('style');
style.textContent = facultyCSS;
document.head.appendChild(style);