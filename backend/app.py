from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Enable CORS for all domains

resume_data = {
    "name": "Kartik Shukla",
    "contact": {
        "phone": "+91-7087811881",
        "email": "kartikshukla008@gmail.com",
        "linkedin": "https://linkedin.com/in/kartikshukla008",
        "github": "https://github.com/Kartikshukla008"
    },
    "professional_summary": "Motivated Computer Science graduate with strong proficiency in Python, REST API development, and scalable backend systems. Skilled in full-lifecycle software development, debugging, and automation. Familiar with cloud-first design practices, Git-based CI/CD, and production-grade scripting. Passionate about infrastructure reliability, cloud-native tools, and supporting global-scale deployments.",
    "technical_skills": [
        "Python", "JavaScript", "Java",
        "Django", "React.js",
        "PostgreSQL", "MySQL", "REST APIs",
        "AWS (EC2, S3, IAM - basic exposure)",
        "Git, GitHub, GitHub Actions"
    ],
    "experience": [
        {
            "title": "Python Developer Intern",
            "company": "Apptunix, Mohali",
            "duration": "Aug 2025 – Present",
            "details": [
                "Built web applications and RESTful APIs using Django and Django REST Framework, with integrated Swagger for API documentation and testing.",
                "Implemented data encryption and custom business logic to meet diverse client requirements on live projects.",
                "Contributed to production-level projects, focusing on feature development, debugging, and performance optimization."
            ]
        },
        {
            "title": "Python Developer Intern",
            "company": "Sigma TechAI (Remote)",
            "duration": "Jan 2025 – Feb 2025",
            "details": [
                "Developed Python-based applications and scripts to improve automation processes.",
                "Worked on debugging and optimizing existing Python code.",
                "Gained hands-on experience with database handling using MySQL.",
                "Followed secure development guidelines to ensure software integrity."
            ]
        }
    ],
    "education": {
        "degree": "Bachelor of Engineering in Computer Science",
        "university": "Chandigarh University, Mohali, Punjab",
        "duration": "March 2020 – July 2024",
        "cgpa": "7.06"
    },
    "projects": [
        {
            "name": "Blogger",
            "tech_stack": ["Python", "React.js", "PostgreSQL", "DRF"],
            "description": [
                "Designed and implemented a task management system with CRUD operations.",
                "Integrated JWT-based authentication for user security.",
                "Developed an automation feature generating daily task summaries via REST APIs."
            ]
        },
        {
            "name": "Food Ordering Website",
            "tech_stack": ["React.js", "PostgreSQL", "REST APIs"],
            "description": [
                "Designed a RESTful API for efficient food ordering and delivery.",
                "Implemented role-based access control for users and administrators.",
                "Optimized database indexing for better query performance."
            ]
        },
        {
            "name": "E-Commerce Website",
            "tech_stack": ["Python", "Django", "MySQL", "HTML", "CSS", "JavaScript"],
            "description": [
                "Built a scalable e-commerce platform supporting product management and order processing.",
                "Implemented Django’s ORM for seamless database operations.",
                "Enhanced security with user authentication and authorization mechanisms."
            ]
        }
    ],
    "certifications": [
        "Sigma TechAI Internship Certificate",
        "Internshala Python Training",
        "Java Programming: Solving Problems with Software"
    ]
}

@app.route('/api/resume', methods=['GET'])
def get_resume():
    return jsonify(resume_data)

@app.route('/api/contact', methods=['POST'])
def contact():
    data = request.json
    print("Contact form submitted:", data)
    return jsonify({"message": "Thank you for reaching out! I will get back to you soon."})

if __name__ == '__main__':
    app.run(debug=True)