//Hide menu group by click on menu header
document.querySelectorAll(".menu-header").forEach(header => {
    header.addEventListener("click", () => {
        header.closest(".menu-group").classList.toggle("collapsed");
    });
});