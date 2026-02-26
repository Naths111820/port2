// SCROLL TO PROJECTS
function scrollProjects(){
  document.getElementById("projects")
    .scrollIntoView({ behavior: "smooth" });
}


// OPEN MODAL
function openModal(id){
  const modal = document.getElementById(id);
  if(modal){
    modal.style.display = "flex";
  }
}


// CLOSE MODAL
function closeModal(id){
  const modal = document.getElementById(id);
  if(modal){
    modal.style.display = "none";
  }
}


// CLOSE MODAL WHEN CLICK OUTSIDE IMAGE
window.onclick = function(event){
  const modals = document.querySelectorAll(".modal");
  modals.forEach(modal=>{
    if(event.target === modal){
      modal.style.display = "none";
    }
  });
};