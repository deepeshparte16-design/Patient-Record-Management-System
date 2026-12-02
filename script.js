
// Get patient records from LocalStorage
let patients = JSON.parse(
    localStorage.getItem("patients")
) || [];

let editingId = null;

// Save data
function saveData() {
    localStorage.setItem(
        "patients",
        JSON.stringify(patients)
    );
}

// Generate unique patient ID
function generateId() {
    return "PAT" + Date.now();
}

// Open form
function openForm() {
    document.getElementById("patientForm")
        .classList.remove("hidden");

    document.getElementById("formTitle").textContent =
        "Add New Patient";
}

// Close form
function closeForm() {
    document.getElementById("patientForm")
        .classList.add("hidden");

    document.getElementById("recordForm").reset();
    editingId = null;
    document.getElementById("patientId").value = "";
}

// Save patient
document.getElementById("recordForm")
.addEventListener("submit", function(e) {

    e.preventDefault();

    const patientData = {
        id: editingId || generateId(),

        name: document.getElementById("name")
            .value.trim(),

        age: document.getElementById("age")
            .value,

        gender: document.getElementById("gender")
            .value,

        phone: document.getElementById("phone")
            .value.trim(),

        address: document.getElementById("address")
            .value.trim(),

        blood: document.getElementById("blood")
            .value,

        problem: document.getElementById("problem")
            .value.trim()
    };

    if (editingId) {

        const index = patients.findIndex(
            p => p.id === editingId
        );

        patients[index] = patientData;

        alert("Patient record updated successfully!");

    } else {

        patients.push(patientData);

        alert("Patient added successfully!");
    }

    saveData();
    displayPatients();
    closeForm();
});

// Display patients
function displayPatients() {

    const table = document.getElementById("patientTable");

    const search = document.getElementById("search")
        .value.toLowerCase();

    table.innerHTML = "";

    const filtered = patients.filter(p =>
        p.name.toLowerCase().includes(search) ||
        p.id.toLowerCase().includes(search)
    );

    document.getElementById("totalPatients")
        .textContent = patients.length;

    document.getElementById("emptyMessage").style.display =
        filtered.length === 0 ? "block" : "none";

    filtered.forEach(p => {

        const row = document.createElement("tr");

        const values = [
            p.id,
            p.name,
            p.age,
            p.gender,
            p.phone,
            p.blood || "-"
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const action = document.createElement("td");

        const viewBtn = document.createElement("button");
        viewBtn.textContent = "View";
        viewBtn.className = "view";
        viewBtn.onclick = () => viewPatient(p.id);

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.className = "edit";
        editBtn.onclick = () => editPatient(p.id);

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.className = "delete";
        deleteBtn.onclick = () => deletePatient(p.id);

        action.append(viewBtn, editBtn, deleteBtn);
        row.appendChild(action);

        table.appendChild(row);
    });
}

// View patient details
function viewPatient(id) {

    const p = patients.find(x => x.id === id);

    if (!p) return;

    alert(
        "PATIENT DETAILS\n\n" +
        "Patient ID: " + p.id +
        "\nName: " + p.name +
        "\nAge: " + p.age +
        "\nGender: " + p.gender +
        "\nPhone: " + p.phone +
        "\nAddress: " + p.address +
        "\nBlood Group: " + (p.blood || "-") +
        "\nMedical Problem: " + p.problem
    );
}

// Edit patient
function editPatient(id) {

    const p = patients.find(x => x.id === id);

    if (!p) return;

    editingId = id;

    document.getElementById("patientId").value = p.id;
    document.getElementById("name").value = p.name;
    document.getElementById("age").value = p.age;
    document.getElementById("gender").value = p.gender;
    document.getElementById("phone").value = p.phone;
    document.getElementById("address").value = p.address;
    document.getElementById("blood").value = p.blood;
    document.getElementById("problem").value = p.problem;

    document.getElementById("formTitle").textContent =
        "Edit Patient Details";

    document.getElementById("patientForm")
        .classList.remove("hidden");

}

// Delete patient
function deletePatient(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this patient?"
    );

    if (confirmDelete) {

        patients = patients.filter(p => p.id !== id);

        saveData();

        displayPatients();

        alert("Patient deleted successfully!");
    }
}

// Load records when website opens
displayPatients();
