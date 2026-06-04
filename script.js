// =====================================
// SELECT ELEMENTS
// =====================================

const addBtn = document.getElementById("addBtn");
const modal = document.getElementById("studentModal");
const closeBtn = document.getElementById("closeBtn");
const form = document.getElementById("studentForm");
const cardContainer = document.getElementById("cardContainer");
const searchInput = document.getElementById("search");


// =====================================
// LOAD STUDENTS FROM LOCAL STORAGE
// =====================================

let students =
    JSON.parse(localStorage.getItem("students")) || [];


// =====================================
// USED TO TRACK EDIT MODE
// =====================================

let editIndex = null;


// =====================================
// OPEN MODAL
// =====================================

addBtn.addEventListener("click", () => {

    form.reset();

    editIndex = null;

    modal.style.display = "flex";

});


// =====================================
// CLOSE MODAL
// =====================================

closeBtn.addEventListener("click", () => {

    modal.style.display = "none";

    form.reset();

    editIndex = null;

});


// =====================================
// SAVE STUDENTS IN LOCAL STORAGE
// =====================================

function saveStudents() {

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

}


// =====================================
// DISPLAY STUDENTS
// =====================================

function renderStudents(studentArray = students) {

    cardContainer.innerHTML = "";

    if (studentArray.length === 0) {

        cardContainer.innerHTML =
            "<h2>No Students Found</h2>";

        return;
    }

    studentArray.forEach((student, index) => {

        const card = document.createElement("div");

        card.classList.add("card");

        card.innerHTML = `

    <h3>
        ${student.name}
    </h3>

    <p>
        <strong>Roll Number:</strong>
        ${student.roll}
    </p>

    <p>
        <strong>Branch:</strong>
        ${student.branch}
    </p>

    <p>
        <strong>Semester:</strong>
        ${student.semester}
    </p>

    <p>
        <strong>Year:</strong>
        ${student.year}
    </p>

    <div class="card-buttons">

        <button
            class="edit-btn"
            onclick="editStudent(${index})"
        >
            Edit
        </button>

        <button
            class="delete-btn"
            onclick="deleteStudent(${index})"
        >
            Delete
        </button>

    </div>

`;
        cardContainer.appendChild(card);

    });

}


// =====================================
// ADD / UPDATE STUDENT
// =====================================

form.addEventListener("submit", (e) => {

    e.preventDefault();


    // ==========================
    // GET INPUT VALUES
    // ==========================

    const name =
        document.getElementById("name")
            .value
            .trim();

    const roll =
        document.getElementById("roll")
            .value
            .trim();

    const branch =
        document.getElementById("branch")
            .value
            .trim();

    const semester =
        document.getElementById("semester")
            .value
            .trim();

    const year =
        document.getElementById("year")
            .value
            .trim();


    // ==========================
    // VALIDATION
    // ==========================

    if (
        !name ||
        !roll ||
        !branch ||
        !semester ||
        !year
    ) {

        alert("Please fill all fields");

        return;
    }


    

    // Duplicate Roll Check

    const exists =
        students.some(
            (student, index) =>

                student.roll === roll &&
                index !== editIndex
        );

    if (exists) {

        alert(
            "Roll Number already exists"
        );

        return;
    }


    // ==========================
    // CREATE STUDENT OBJECT
    // ==========================

    const newStudent = {

        name,
        roll,
        branch,
        semester,
        year

    };


    // ==========================
    // EDIT MODE
    // ==========================

    if (editIndex !== null) {

        students[editIndex] =
            newStudent;

        alert(
            "Student Updated Successfully"
        );

    }

    // ==========================
    // ADD MODE
    // ==========================

    else {

        students.push(
            newStudent
        );

        alert(
            "Student Added Successfully"
        );

    }


    // ==========================
    // SAVE DATA
    // ==========================

    saveStudents();


    // ==========================
    // UPDATE UI
    // ==========================

    renderStudents();


    // ==========================
    // RESET FORM
    // ==========================

    form.reset();

    modal.style.display = "none";

    editIndex = null;

});


// =====================================
// EDIT STUDENT
// =====================================

function editStudent(index) {

    const student =
        students[index];

    document.getElementById("name").value =
        student.name;

    document.getElementById("roll").value =
        student.roll;

    document.getElementById("branch").value =
        student.branch;

    document.getElementById("semester").value =
        student.semester;

    document.getElementById("year").value =
        student.year;

    editIndex = index;

    modal.style.display = "flex";

}


// =====================================
// DELETE STUDENT
// =====================================

function deleteStudent(index) {

    const confirmDelete =
        confirm(
            "Delete this student?"
        );

    if (!confirmDelete) {
        return;
    }

    students.splice(index, 1);

    saveStudents();

    renderStudents();

}


// =====================================
// SEARCH STUDENT
// =====================================

searchInput.addEventListener("input", () => {

    const searchValue =
        searchInput.value
            .toLowerCase();

    const filteredStudents =
        students.filter(student =>

            student.name
                .toLowerCase()
                .includes(searchValue)

            ||

            student.roll
                .toLowerCase()
                .includes(searchValue)

            ||

            student.branch
                .toLowerCase()
                .includes(searchValue)

        );

    renderStudents(filteredStudents);

});


// =====================================
// INITIAL LOAD
// =====================================

renderStudents();