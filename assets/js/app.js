

const cl = console.log;


const projectContainer = document.getElementById("projectContainer");


const projectForm = document.getElementById("projectForm");

const clientNameControl = document.getElementById("clientName");
const projectNameControl = document.getElementById("projectName");
const budgetControl = document.getElementById("budget");
const deadlineControl = document.getElementById("deadline");
const statusControl = document.getElementById("status");

const submitBtn = document.getElementById("submitBtn");






const STORAGE_KEY = "defaultProjectArr";


const defaultProjectArr = [
    {
        projectId: 101,
        clientName: "Amit Sharma",
        projectName: "E-Commerce Website",
        budget: 25000,
        deadline: "2026-12-25",
        status: "Pending"
    },
    {
        projectId: 102,
        clientName: "Rahul Patil",
        projectName: "Portfolio Website",
        budget: 15000,
        deadline: "2026-12-28",
        status: "In Progress"
    },
    {
        projectId: 103,
        clientName: "Priya Verma",
        projectName: "Food Delivery App",
        budget: 35000,
        deadline: "2026-12-30",
        status: "Completed"
    }
];


let projectArr = JSON.parse(localStorage.getItem(STORAGE_KEY)) || defaultProjectArr;


function saveToLocalStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projectArr));
}

saveToLocalStorage();

function createcards(Arr){
    let result="";
    Arr.forEach((project)=>{
             result += `

            <div class="col-md-6 col-lg-4">

                <div class="project-card">

                    <h5>${project.projectName}</h5>

                    <p>
                        <strong>Client:</strong>
                        ${project.clientName}
                    </p>

                    <p>
                        <strong>Budget:</strong>
                        ₹${project.budget}
                    </p>

                    <p>
                        <strong>Deadline:</strong>
                        ${project.deadline}
                    </p>

                    
                    <div class="mt-3">

                        <button class="btn btn-success edit-btn"
                            onclick="onEdit(${project.projectId})"" >
                            Edit
                        </button>

                        <button class="btn btn-danger delete-btn"
                            onclick="onRemove(${project.projectId})"">
                            Delete
                        </button>

                    </div>

                </div>

            </div>
        `;
    });

    projectContainer.innerHTML = result;

    
}
createcards(projectArr)

const onProjectAdd = (eve) => {

    eve.preventDefault();

    let projectObj = {
        projectId: Date.now(),
        clientName: clientNameControl.value,
        projectName: projectNameControl.value,
        budget: budgetControl.value,
        deadline: deadlineControl.value,
        status: statusControl.value
    };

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

//Edit & Update Functionality

const cancelEdit = document.getElementById("cancelEdit");
const updateBtn = document.getElementById("updateBtn");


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



