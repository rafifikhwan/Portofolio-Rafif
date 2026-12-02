
// =========================
// DARK MODE & LIGHT MODE
// =========================

// Mengambil tombol pergantian tema
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle.querySelector("i");

// Mengambil tema yang tersimpan
const savedTheme = localStorage.getItem("portfolio-theme");

// Mengatur tema awal
if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    themeIcon.classList.replace("fa-moon", "fa-sun");
}

// Mengganti tema saat tombol diklik
themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("light-mode");

    const isLight = document.body.classList.contains("light-mode");

    if (isLight) {
        themeIcon.classList.replace("fa-moon", "fa-sun");
        localStorage.setItem("portfolio-theme", "light");
    } else {
        themeIcon.classList.replace("fa-sun", "fa-moon");
        localStorage.setItem("portfolio-theme", "dark");
    }

});


// =========================
// MOBILE NAVIGATION
// =========================

// Mengambil tombol menu dan daftar navigasi
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const menuIcon = menuBtn.querySelector("i");

// Membuka dan menutup menu HP
menuBtn.addEventListener("click", function() {

    navLinks.classList.toggle("active");

    const menuIsOpen = navLinks.classList.contains("active");

    if (menuIsOpen) {
        menuIcon.classList.replace("fa-bars", "fa-xmark");
        menuBtn.setAttribute("aria-expanded", "true");
    } else {
        menuIcon.classList.replace("fa-xmark", "fa-bars");
        menuBtn.setAttribute("aria-expanded", "false");
    }

});

// Menutup menu setelah salah satu link diklik
navLinks.querySelectorAll("a").forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.classList.remove("active");

        menuIcon.classList.replace("fa-xmark", "fa-bars");
        menuBtn.setAttribute("aria-expanded", "false");

    });

});
