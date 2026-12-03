
// LOGIN FUNCTION
function login(event) {
    event.preventDefault();

    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "student" && pass === "1234") {
        localStorage.setItem("loggedIn", "true");
        window.location.href = "index.html";
    }
    else {
        alert("Invalid Username or Password");
    }
}

// CHECK LOGIN
if (!window.location.pathname.endsWith("login.html")) {
    if (localStorage.getItem("loggedIn") !== "true") {
        window.location.href = "login.html";
    }
}

// LOGOUT FUNCTION
function logout() {
    localStorage.removeItem("loggedIn");
    window.location.href = "login.html";
}

// GET STUDENT DATA
function getStudents() {
    return JSON.parse(localStorage.getItem("students")) || [];
}

// SAVE STUDENT DATA
function saveStudents(students) {
    localStorage.setItem("students", JSON.stringify(students));
}

// MARKS ANALYSIS
let marksForm = document.getElementById("marksForm");

if (marksForm) {
    marksForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let name = document.getElementById("name").value.trim();

        let marks = [
            Number(document.getElementById("m1").value),
            Number(document.getElementById("m2").value),
            Number(document.getElementById("m3").value),
            Number(document.getElementById("m4").value),
            Number(document.getElementById("m5").value)
        ];

        if (marks.some(m => m < 0 || m > 100)) {
            alert("Marks must be between 0 and 100");
            return;
        }

        let total = marks.reduce((a, b) => a + b, 0);
        let percentage = total / 5;

        let grade;

        if (percentage >= 90)
            grade = "A+";
        else if (percentage >= 80)
            grade = "A";
        else if (percentage >= 70)
            grade = "B";
        else if (percentage >= 60)
            grade = "C";
        else if (percentage >= 50)
            grade = "D";
        else
            grade = "F";

        let status = marks.some(m => m < 35) ? "Fail" : "Pass";

        let student = {
            name: name,
            total: total,
            percentage: percentage.toFixed(2),
            grade: grade,
            status: status
        };

        let students = getStudents();
        students.push(student);
        saveStudents(students);

        document.getElementById("result").innerHTML =
            "<h3>Analysis Result</h3>" +
            "Student: " + name + "<br>" +
            "Total Marks: " + total + "/500<br>" +
            "Percentage: " + percentage.toFixed(2) + "%<br>" +
            "Grade: " + grade + "<br>" +
            "Status: " + status;

        marksForm.reset();
    });
}

// DISPLAY RESULTS TABLE
let tableBody = document.getElementById("tableBody");

if (tableBody) {
    let students = getStudents();

    tableBody.innerHTML = "";

    students.forEach(student => {
        let row = document.createElement("tr");

        [
            student.name,
            student.total,
            student.percentage + "%",
            student.grade,
            student.status
        ].forEach(value => {
            let cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        tableBody.appendChild(row);
    });

    let emptyMessage = document.getElementById("emptyMessage");

    if (emptyMessage) {
        emptyMessage.style.display =
            students.length === 0 ? "block" : "none";
    }
}

// DASHBOARD DATA
if (document.getElementById("totalStudents")) {
    let students = getStudents();

    let passed = students.filter(s => s.status === "Pass").length;
    let failed = students.filter(s => s.status === "Fail").length;

    document.getElementById("totalStudents").textContent =
        students.length;

    document.getElementById("passStudents").textContent =
        passed;

    document.getElementById("failStudents").textContent =
        failed;
}

// CONTACT FORM
function contactForm(event) {
    event.preventDefault();

    alert("Your message has been submitted successfully!");

    document.getElementById("contactResult").textContent =
        "Thank you for contacting us!";

    event.target.reset();
}
