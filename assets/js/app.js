const cl = console.log;

const projectContainer = document.getElementById('projectContainer');




const cancelEdit = document.getElementById("cancelEdit");
const updateBtn = document.getElementById("updateBtn");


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

// Store default array only if LocalStorage is empty
if (!localStorage.getItem("projectArr")) {
    localStorage.setItem("projectArr", JSON.stringify(projectArr));
}

// Get LocalStorage data
projectArr = JSON.parse(localStorage.getItem("projectArr")) || [];

function saveToLocalStorage() {
    localStorage.setItem("projectArr", JSON.stringify(projectArr));
}

// Read Functionality
function onProjectRead(Arr) {

    let result = "";

    Arr.forEach(project => {

        result += `
            <div class="col-md-4 mb-4">
                <div class="card shadow p-3">

                    <h4>${project.clientName}</h4>
                    <p>Project Name: ${project.projectName}</p>
                    <p>Budget: ₹${project.budget}</p>
                    <p>Deadline: ${project.deadline}</p>
                    <p>Status: ${project.status}</p>

                    <button class="btn btn-primary">Edit</button>
                    <button class="btn btn-danger">Delete</button>

                </div>
            </div>
        `;
    });

    projectContainer.innerHTML = result;
}

onProjectRead(projectArr);



// Edit Functionality

function onEdit(id) {

    let editObj = projectArr.find(project => {
        return project.projectId === id;
    });


    clientNameControl.value = editObj.clientName;
    projectNameControl.value = editObj.projectName;
    budgetControl.value = editObj.budget;
    deadlineControl.value = editObj.deadline;
    statusControl.value = editObj.status;

    projectForm.setAttribute("edit-id", edit-id); 
    //  setAttribute() is used to temporarily store the selected project ID in the form. During update, we retrieve that ID using getAttribute() and update the correct project.
    submitBtn.classList.add("d-none");
    updateBtn.classList.remove("d-none");
    cancelEdit.classList.remove("d-none");

}


// Update functionality

function onUpdate() {
    let update_ID = Number(projectForm.getAttribute("edit-id"));
    let update_OBJ = projectArr.find(project => {
        return project.projectId === update_ID;
    });

    update_OBJ.clientName = clientNameControl.value.trim();
    update_OBJ.projectName = projectNameControl.value.trim();
    update_OBJ.budget = Number(budgetControl.value);
    update_OBJ.deadline = deadlineControl.value;
    update_OBJ.status = statusControl.value;

    saveToLocalStorage();
    createcards(projectArr);
    resetForm();

    Swal.fire(
        "Updated!",
        "Project updated successfully.",
        "success"
    );

}

function resetForm() {

    projectForm.reset();
    projectForm.removeAttribute("edit-id");
    submitBtn.classList.remove("d-none");
    updateBtn.classList.add("d-none");
    cancelEdit.classList.add("d-none");

}


updateBtn.addEventListener("click", onUpdate);
cancelEdit.addEventListener("click", resetForm);
projectForm.addEventListener("submit", onProjectAdd);



