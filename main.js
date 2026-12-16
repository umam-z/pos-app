const sidebar = document.querySelector(".sidebar");
const overlay = document.querySelector(".overlay");
const menuToggle = document.querySelector(".menu-toggle");
menuToggle.addEventListener("click", function () {
    sidebar.classList.toggle("sidebar--active");
    overlay.classList.toggle("overlay--active");
});
overlay.addEventListener("click", function () {
    sidebar.classList.remove("sidebar--active");
    overlay.classList.remove("overlay--active");
});