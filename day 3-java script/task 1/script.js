// Student Management System - JavaScript (ES6+)
const STORAGE_KEY = "sms_students";

// Fetch saved records from localStorage when the page loads.
let students = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

const studentForm = document.getElementById("studentForm");
const studentTable = document.getElementById("studentTable");
const searchInput = document.getElementById("searchInput");
const recordCount = document.getElementById("recordCount");
const emptyMessage = document.getElementById("emptyMessage");

const saveStudents = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
};

const displayStudents = (records = students) => {
  studentTable.innerHTML = "";

  records.forEach((student) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${escapeHTML(student.name)}</td>
      <td>${escapeHTML(student.roll)}</td>
      <td>${escapeHTML(student.department)}</td>
      <td>${escapeHTML(student.email)}</td>
      <td><button class="delete-btn" data-id="${student.id}">Delete</button></td>
    `;
    studentTable.appendChild(row);
  });

  recordCount.textContent = `${records.length} student${records.length === 1 ? "" : "s"}`;
  emptyMessage.hidden = records.length !== 0;
};

// Escape user-entered text before placing it in HTML.
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[character]));
}

// Add a student using an object and the array push() method.
studentForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const student = {
    id: crypto.randomUUID(),
    name: document.getElementById("studentName").value.trim(),
    roll: document.getElementById("studentRoll").value.trim(),
    department: document.getElementById("studentDept").value.trim(),
    email: document.getElementById("studentEmail").value.trim()
  };

  const duplicate = students.some((item) =>
    item.roll.toLowerCase() === student.roll.toLowerCase()
  );

  if (duplicate) {
    alert("A student with this roll number already exists.");
    return;
  }

  students.push(student);
  saveStudents();
  displayStudents();
  studentForm.reset();
});

// Search records using filter().
searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.trim().toLowerCase();
  const filteredStudents = students.filter((student) =>
    [student.name, student.roll, student.department, student.email]
      .some((value) => value.toLowerCase().includes(keyword))
  );
  displayStudents(filteredStudents);
});

// Delete a record using filter() and its unique ID.
studentTable.addEventListener("click", (event) => {
  if (!event.target.classList.contains("delete-btn")) return;

  const studentId = event.target.dataset.id;
  students = students.filter((student) => student.id !== studentId);
  saveStudents();
  displayStudents();
});

displayStudents();
