const sidebar = document.querySelector(".sidebar");
const overlay = document.querySelector(".overlay");
const menuToggle = document.querySelector(".menu-toggle");
menuToggle.addEventListener("click", function () {
    sidebar.classList.toggle("active");
    overlay.classList.toggle("active");
});
overlay.addEventListener("click", function () {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");
});