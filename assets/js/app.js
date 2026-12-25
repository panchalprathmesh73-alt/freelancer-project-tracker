
const cl = console.log;

// Get Elements

const projectContainer = document.getElementById("projectContainer");
const projectForm = document.getElementById("projectForm");

const clientNameControl = document.getElementById("clientName");
const projectNameControl = document.getElementById("projectName");
const budgetControl = document.getElementById("budget");
const deadlineControl = document.getElementById("deadline");
const statusControl = document.getElementById("status");

const totalProjects = document.getElementById("totalProjects");
const pendingProjects = document.getElementById("pendingProjects");
const completedProjects = document.getElementById("completedProjects");

const submitBtn = document.getElementById("submitBtn");
const updateBtn = document.getElementById("updateBtn");
const cancelEdit = document.getElementById("cancelEdit");
const formHeading = document.getElementById("formHeading");


// Default Array

let projectArr = [
    {
        projectId: 101,
        clientName: "Rahul",
        projectName: "Website Development",
        budget: 25000,
        deadline: "2027-01-15",
        status: "Pending"
    },
    {
        projectId: 102,
        clientName: "Amit",
        projectName: "E-commerce Website",
        budget: 50000,
        deadline: "2027-02-10",
        status: "Completed"
    },
    {
        projectId: 103,
        clientName: "Priya",
        projectName: "Portfolio Website",
        budget: 15000,
        deadline: "2027-01-25",
        status: "In Progress"
    },
    {
        projectId: 104,
        clientName: "Sneha",
        projectName: "Blog Website",
        budget: 20000,
        deadline: "2027-02-20",
        status: "Pending"
    },
    {
        projectId: 105,
        clientName: "Rohit",
        projectName: "Landing Page",
        budget: 12000,
        deadline: "2027-03-05",
        status: "Completed"
    }
];


// LocalStorage

if (!localStorage.getItem("projectArr")) {
    localStorage.setItem("projectArr", JSON.stringify(projectArr));
}

projectArr = JSON.parse(localStorage.getItem("projectArr")) || [];

function saveToLocalStorage() {
    localStorage.setItem("projectArr", JSON.stringify(projectArr));
}


// Dashboard Count

function dashboardCount() {

    totalProjects.innerHTML = projectArr.length;

    pendingProjects.innerHTML = projectArr.filter(project => {
        return project.status === "Pending";
    }).length;

    completedProjects.innerHTML = projectArr.filter(project => {
        return project.status === "Completed";
    }).length;
}


// Read Functionality

function onProjectRead(arr) {

    let result = "";

    arr.forEach(project => {

        result += `
            <div class="col-md-4 mb-4">

                <div class="card shadow p-3">

                    <h4>${project.clientName}</h4>

                    <p><b>Project:</b> ${project.projectName}</p>

                    <p><b>Budget:</b> ₹${project.budget}</p>

                    <p><b>Deadline:</b> ${project.deadline}</p>

                    <p><b>Status:</b> ${project.status}</p>

                    <button class="btn btn-primary btn-block"
                        onclick="onEdit(${project.projectId})">
                        Edit
                    </button>

                    <button class="btn btn-danger btn-block"
                        onclick="onRemove(${project.projectId})">
                        Delete
                    </button>

                </div>

            </div>
        `;
    });

    projectContainer.innerHTML = result;

    dashboardCount();
}

onProjectRead(projectArr);


// Add Functionality

function onProjectAdd(eve) {

    eve.preventDefault();

    let projectObj = {
        projectId: Date.now(),
        clientName: clientNameControl.value.trim(),
        projectName: projectNameControl.value.trim(),
        budget: Number(budgetControl.value),
        deadline: deadlineControl.value,
        status: statusControl.value
    };

    if (
        !projectObj.clientName ||
        !projectObj.projectName ||
        !projectObj.budget ||
        !projectObj.deadline ||
        !projectObj.status
    ) {
        Swal.fire("Warning!", "Please fill all fields!", "warning");
        return;
    }

    projectArr.push(projectObj);

    saveToLocalStorage();

    onProjectRead(projectArr);

    resetForm();

    Swal.fire("Success!", "Project Added Successfully!", "success");
}


// Edit Functionality

function onEdit(id) {

    let editObj = projectArr.find(project => {
        return project.projectId === id;
    });

    if (editObj) {

        clientNameControl.value = editObj.clientName;
        projectNameControl.value = editObj.projectName;
        budgetControl.value = editObj.budget;
        deadlineControl.value = editObj.deadline;
        statusControl.value = editObj.status;

        projectForm.setAttribute("edit-id", id);

        submitBtn.classList.add("d-none");
        updateBtn.classList.remove("d-none");
        cancelEdit.classList.remove("d-none");

        formHeading.innerHTML = "Update Project";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
}


// Update Functionality

function onUpdate() {

    let updateId = Number(projectForm.getAttribute("edit-id"));

    let updateIndex = projectArr.findIndex(project => {
        return project.projectId === updateId;
    });

    if (updateIndex !== -1) {

        if (
            !clientNameControl.value.trim() ||
            !projectNameControl.value.trim() ||
            !budgetControl.value ||
            !deadlineControl.value ||
            !statusControl.value
        ) {
            Swal.fire("Warning!", "Please fill all fields!", "warning");
            return;
        }

        projectArr[updateIndex].clientName = clientNameControl.value.trim();
        projectArr[updateIndex].projectName = projectNameControl.value.trim();
        projectArr[updateIndex].budget = Number(budgetControl.value);
        projectArr[updateIndex].deadline = deadlineControl.value;
        projectArr[updateIndex].status = statusControl.value;

        saveToLocalStorage();

        onProjectRead(projectArr);

        resetForm();

        Swal.fire("Updated!", "Project updated successfully.", "success");
    }
}


// Reset Functionality

function resetForm() {

    projectForm.reset();

    projectForm.removeAttribute("edit-id");

    submitBtn.classList.remove("d-none");
    updateBtn.classList.add("d-none");
    cancelEdit.classList.add("d-none");

    formHeading.innerHTML = "Add New Project";
}


// Delete Functionality

function onRemove(id) {

    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
    }).then(result => {

        if (result.isConfirmed) {

            let removeIndex = projectArr.findIndex(project => {
                return project.projectId === id;
            });

            if (removeIndex !== -1) {

                projectArr.splice(removeIndex, 1);

                saveToLocalStorage();

                onProjectRead(projectArr);

                Swal.fire(
                    "Deleted!",
                    "Project has been deleted.",
                    "success"
                );
            }
        }
    });
}


// Event Listeners

projectForm.addEventListener("submit", onProjectAdd);

updateBtn.addEventListener("click", onUpdate);

cancelEdit.addEventListener("click", resetForm);
