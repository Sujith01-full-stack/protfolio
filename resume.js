function toggleSkills(id, element) {
    const content = document.getElementById(id);
    const arrow = element.querySelector(".arrow");

    content.classList.toggle("show");
    arrow.classList.toggle("rotate");
}