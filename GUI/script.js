
console.log("Student GUI JavaScript is running!");

// Get HTML elements
const studentForm = document.getElementById("studentForm");
const studentTableBody = document.getElementById("studentTableBody");
const totalStudents = document.getElementById("totalStudents");
const searchInput = document.getElementById("searchInput");

// Store student records
let students = [];

// Display students in the table
function displayStudents(records) {
    studentTableBody.innerHTML = "";

    records.forEach((student, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${student.studentId}</td>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>
                <button onclick="editStudent('${student.studentId}')">Edit</button>
                <button onclick="deleteStudent('${student.studentId}')">Delete</button>
            </td>
        `;

        studentTableBody.appendChild(row);
    });

    totalStudents.textContent = students.length;
}

// Load students from Django API
async function loadStudents() {
    console.log("Loading students...");

    try {
        const response = await fetch("/api/students/");

        console.log("API response status:", response.status);

        if (!response.ok) {
            throw new Error("Could not load student records.");
        }

        const data = await response.json();

        console.log("Students received:", data);

        students = data.map(student => ({
            id: student.id,
            studentId: student.student_id,
            name: student.name,
            email: student.email
        }));

        displayStudents(students);

    } catch (error) {
        console.error("Error loading students:", error);
        alert("Could not connect to the student database.");
    }
}

// Add a new student
studentForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const studentId = document.getElementById("studentId").value.trim();
    const name = document.getElementById("studentName").value.trim();
    const email = document.getElementById("studentEmail").value.trim();

    if (students.some(student => student.studentId === studentId)) {
        alert("This student ID already exists.");
        return;
    }

    try {
        const response = await fetch("/api/students/", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                student_id: studentId,
                name: name,
                email: email
            })
        });

        const result = await response.json();

        if (!response.ok) {
            alert("Could not add student: " + JSON.stringify(result));
            return;
        }

        alert("Student added successfully!");

        studentForm.reset();
        await loadStudents();

    } catch (error) {
        console.error("Error adding student:", error);
        alert("Could not save student.");
    }
});

// Search students
searchInput.addEventListener("input", function() {
    const searchText = searchInput.value.trim().toLowerCase();

    const filteredStudents = students.filter(student =>
        student.studentId.toLowerCase().includes(searchText) ||
        student.name.toLowerCase().includes(searchText) ||
        student.email.toLowerCase().includes(searchText)
    );

    displayStudents(filteredStudents);
});

// Edit student information
async function editStudent(studentId) {
    const student = students.find(item => item.studentId === studentId);

    if (!student) return;

    const newName = prompt("Enter the updated name:", student.name);
    if (newName === null) return;

    const newEmail = prompt("Enter the updated email:", student.email);
    if (newEmail === null) return;

    try {
        const response = await fetch(`/api/students/${studentId}/`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                student_id: student.studentId,
                name: newName.trim(),
                email: newEmail.trim()
            })
        });

        if (!response.ok) {
            alert("Could not update student.");
            return;
        }

        alert("Student updated successfully!");
        await loadStudents();

    } catch (error) {
        console.error("Update error:", error);
        alert("Could not update student.");
    }
}

// Delete student
async function deleteStudent(studentId) {
    const confirmed = confirm("Are you sure you want to delete this student?");

    if (!confirmed) return;

    try {
        const response = await fetch(`/api/students/${studentId}/`, {
            method: "DELETE"
        });

        if (!response.ok) {
            alert("Could not delete student.");
            return;
        }

        alert("Student deleted successfully!");
        await loadStudents();

    } catch (error) {
        console.error("Delete error:", error);
        alert("Could not delete student.");
    }
}

// Load saved records when the page opens
loadStudents();

