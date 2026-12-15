// Hide menu group by click on menu header
document.querySelectorAll(".menu-header").forEach(header => {
    header.addEventListener("click", () => {
        header.closest(".menu-group").classList.toggle("collapsed");
    });
});

// --- Project modal ----
let modalOverlay = document.querySelector("#create-project-overlay");

function displayModal() {
    modalOverlay.classList.add("active");
}

function hideModal(element) {
    element.classList.remove("active");
}

document.querySelector("#create-project").addEventListener("click", displayModal);

// Hide modal by click on overlay
modalOverlay.addEventListener("click", event => {
    hideModal(event.target);
});

//Hide modal by clikck cancel
document.querySelector("#modal-cancel-btn").addEventListener("click", () => {
    hideModal(modalOverlay);
});

// Hide modal by click Esc
document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modalOverlay.classList.contains("active"))
        hideModal(modalOverlay);
});