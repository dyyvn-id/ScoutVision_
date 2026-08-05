/* ===================================
   SCOUTVISION
   JavaScript Premium
=================================== */

// ===========================
// LOADING SCREEN
// ===========================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.visibility = "hidden";

    }, 1800);

});

// ===========================
// TOMBOL MULAI
// ===========================

const tombol = document.getElementById("mulai");

tombol.addEventListener("click", () => {

    document
        .getElementById("materi")
        .scrollIntoView({

            behavior: "smooth"

        });

});

// ===========================
// ANIMASI HEADER
// ===========================

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if (window.scrollY > 50) {

        header.style.background = "rgba(30,20,15,.92)";
        header.style.boxShadow = "0 10px 25px rgba(0,0,0,.3)";

    } else {

        header.style.background = "rgba(0,0,0,.15)";
        header.style.boxShadow = "none";

    }

});

// ===========================
// ANIMASI SAAT SCROLL
// ===========================

const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

        }

    });

}, {

    threshold: 0.2

});

sections.forEach(section => {

    section.style.opacity = "0";
    section.style.transform = "translateY(60px)";
    section.style.transition = "1s";

    observer.observe(section);

});

// ===========================
// EFEK TOMBOL
// ===========================

tombol.addEventListener("mouseenter", () => {

    tombol.style.transform = "scale(1.05)";

});

tombol.addEventListener("mouseleave", () => {

    tombol.style.transform = "scale(1)";

});

// ===========================
// PESAN PENUTUP
// ===========================

console.log("⚜️ ScoutVision berhasil dijalankan.");

// ===========================
// GALERI LIGHTBOX
// ===========================

const gambar = document.querySelectorAll(".gallery-grid img");

const lightbox = document.getElementById("lightbox");

const lightboxImg = document.getElementById("lightbox-img");

const closeBtn = document.getElementById("close");

gambar.forEach(img=>{

img.addEventListener("click",()=>{

lightbox.style.display="flex";

lightboxImg.src=img.src;

});

});

closeBtn.addEventListener("click",()=>{

lightbox.style.display="none";

});

lightbox.addEventListener("click",(e)=>{

if(e.target===lightbox){

lightbox.style.display="none";

}

});