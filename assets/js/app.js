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



