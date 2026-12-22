
<<<<<<<<< Temporary merge branch 1
const cl = console.log;


const projectContainer = document.getElementById("projectContainer");
=========


const projectForm = document.getElementById("projectForm");

const clientNameControl = document.getElementById("clientName");
const projectNameControl = document.getElementById("projectName");
const budgetControl = document.getElementById("budget");
const deadlineControl = document.getElementById("deadline");
const statusControl = document.getElementById("status");

const submitBtn = document.getElementById("submitBtn");
>>>>>>>>> Temporary merge branch 2




<<<<<<<<< Temporary merge branch 1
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


updateBtn.addEventListener("click", onUpdate);
cancelEdit.addEventListener("click", resetForm);
projectForm.addEventListener("submit", onProjectAdd);
>>>>>>>>> Temporary merge branch 2
