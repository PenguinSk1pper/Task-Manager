// Hide menu group by click on menu header
document.querySelectorAll(".menu-header").forEach(header => {
    header.addEventListener("click", () => {
        header.closest(".menu-group").classList.toggle("collapsed");
    });
});

// Project modal
let modalOverlay = document.querySelector("#create-project-overlay");

function displayModal() {
    modalOverlay.classList.add("active");
}

function hideModal(element) {
    element.classList.remove("active");
}

document.querySelector("#create-project").addEventListener("click", displayModal);

// Hide modal by click on overlay
document.querySelector("#create-project-overlay").addEventListener("click", (event) => {
    hideModal(event.target);
});