<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Student Management - CRUD</title>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
<style>
  body { font-family: Arial, sans-serif; background: #f4f4f4; margin: 0; padding: 20px; }
  .box { max-width: 600px; margin: auto; background: #fff; border: 1px solid #ccc; padding: 20px; }
  h1 { margin-top: 0; }
  input, select { width: 100%; padding: 12px; margin-bottom: 12px; border: 1px solid #bbb; font-size: 15px; box-sizing: border-box; }
  .btn { background: #1b6e1b; color: #fff; border: none; padding: 12px 18px; font-size: 15px; cursor: pointer; }
  .btn:hover { background: #145214; }
  table { width: 100%; border-collapse: collapse; margin-top: 20px; }
  th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
  th { background: #eee; }
  .act { padding: 8px 12px; margin-right: 4px; }
</style>
</head>
<body>
<div class="box">
  <h1>Student Management</h1>

  <!-- Form -->
  <input type="number" id="id" placeholder="Student ID">
  <input type="text" id="name" placeholder="Student Name">
  <input type="number" id="age" placeholder="Student Age">
  <select id="gender">
    <option value="">Select Gender</option>
    <option value="Male">Male</option>
    <option value="Female">Female</option>
  </select>
  <button class="btn" id="saveBtn" onclick="saveStudent()">Add Student</button>

  <!-- Table -->
  <table>
    <thead>
      <tr><th>ID</th><th>Name</th><th>Age</th><th>Gender</th><th>Actions</th></tr>
    </thead>
    <tbody id="tableBody"></tbody>
  </table>
</div>

<script>
  // 1. Data source: array of objects
  let students = [
    { id: 1, name: "sok",  age: 20, gender: "Male" },
    { id: 2, name: "maly", age: 25, gender: "Female" }
  ];

  let editIndex = -1; // -1 = add mode, otherwise the index being edited

  const idInput = document.getElementById("id");
  const nameInput = document.getElementById("name");
  const ageInput = document.getElementById("age");
  const genderInput = document.getElementById("gender");
  const saveBtn = document.getElementById("saveBtn");

  function loadTable() {
    const tbody = document.getElementById("tableBody");
    tbody.innerHTML = "";
    students.forEach((s, index) => {
      tbody.innerHTML += `
        <tr>
          <td>${s.id}</td>
          <td>${s.name}</td>
          <td>${s.age}</td>
          <td>${s.gender}</td>
          <td>
            <button class="btn act" onclick="editStudent(${index})"><i class="fa-solid fa-pen-to-square"></i></button>
            <button class="btn act" onclick="deleteStudent(${index})"><i class="fa-solid fa-trash"></i></button>
          </td>
        </tr>`;
    });
  }

  function saveStudent() {
    const student = {
      id: Number(idInput.value),
      name: nameInput.value.trim(),
      age: Number(ageInput.value),
      gender: genderInput.value
    };

    if (!idInput.value || !student.name || !ageInput.value || !student.gender) {
      alert("Please fill in all fields.");
      return;
    }

    if (editIndex === -1) {
      // ADD: reject a duplicate ID
      if (students.some(s => s.id === student.id)) {
        alert("This Student ID already exists.");
        return;
      }
      students.push(student);
    } else {
      // UPDATE: replace the item being edited
      students[editIndex] = student;
      editIndex = -1;
      saveBtn.textContent = "Add Student";
    }

    clearForm();
    loadTable();
  }

  function editStudent(index) {
    const s = students[index];
    idInput.value = s.id;
    nameInput.value = s.name;
    ageInput.value = s.age;
    genderInput.value = s.gender;
    editIndex = index;
    saveBtn.textContent = "Update Student";
  }

  function deleteStudent(index) {
    if (confirm("Delete this student?")) {
      students.splice(index, 1);
      if (editIndex === index) { editIndex = -1; clearForm(); saveBtn.textContent = "Add Student"; }
      loadTable();
    }
  }

  function clearForm() {
    idInput.value = nameInput.value = ageInput.value = genderInput.value = "";
  }

  loadTable(); // run on page load
</script>
</body>
</html>
