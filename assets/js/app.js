const cl = console.log;

const projectContainer = document.getElementById('projectContainer');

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