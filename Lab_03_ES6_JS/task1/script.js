// Student Class (ES6)
class Student {
    constructor(id, name, semester, courses) {
        this.id = id;
        this.name = name;
        this.semester = semester;
        this.courses = courses;
    }

    getDetails() {
        return `
            <div class="student-card">
                <h3>${this.name}</h3>
                <p><strong>ID:</strong> ${this.id}</p>
                <p><strong>Semester:</strong> ${this.semester}</p>
                <p><strong>Courses:</strong> ${this.courses.join(", ")}</p>
            </div>
        `;
    }
}

// Create student objects using const
const student1 = new Student(1, "Sameen Ayyaz", 3, ["OOP", "DSA", "DBMS"]);
const student2 = new Student(2, "Manahil Asif", 3, ["Penetration Testing", "Ethical hacking", "SOCs"]);
const student3 = new Student(3, "Aliza Zaman", 2, ["Web Dev", "Math", "Physics"]);
const student4 = new Student(4, "Urwa Kashaf", 4, ["AI", "ML", "Cloud Computing"]);

// Store students in array using let
let studentList = [student1, student2, student3, student4];

// Select div
const studentsDiv = document.getElementById("students");

// Display students dynamically using innerHTML
let output = "";

for (let student of studentList) {
    output += student.getDetails();
}

studentsDiv.innerHTML = output;