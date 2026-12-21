

function onRemove(id) {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed){
        let RemoveIndex = defaultProjectArr.findIndex( f => f.projectId === id);
        defaultProjectArr.splice(RemoveIndex,1);
        saveToLocalStorage();
        let data = document.getElementById(id);
        data.remove();     
    }
      Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success",
      });
  });
}
