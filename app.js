// =========================
// LIGHTBOX FUNCTIONALITY
// =========================

const images = document.querySelectorAll(".gallery-card img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

const closeBtn = document.querySelector(".close-btn");
const nextBtn = document.querySelector(".next-btn");
const prevBtn = document.querySelector(".prev-btn");

let currentIndex = 0;

// Open Lightbox
images.forEach((img, index) => {
    img.addEventListener("click", () => {
        lightbox.style.display = "flex";
        lightboxImg.src = img.src;
        currentIndex = index;
    });
});

// Close Lightbox
closeBtn.addEventListener("click", () => {
    lightbox.style.display = "none";
});

// Close on Background Click
lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
        lightbox.style.display = "none";
    }
});

// Next Image
nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % images.length;
    lightboxImg.src = images[currentIndex].src;
});

// Previous Image
prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    lightboxImg.src = images[currentIndex].src;
});

// Keyboard Navigation
document.addEventListener("keydown", (e) => {

    if (lightbox.style.display === "flex") {

        if (e.key === "ArrowRight") {
            currentIndex = (currentIndex + 1) % images.length;
            lightboxImg.src = images[currentIndex].src;
        }

        if (e.key === "ArrowLeft") {
            currentIndex = (currentIndex - 1 + images.length) % images.length;
            lightboxImg.src = images[currentIndex].src;
        }

        if (e.key === "Escape") {
            lightbox.style.display = "none";
        }
    }
});


// =========================
// FILTER FUNCTIONALITY
// =========================

const filterButtons =
    document.querySelectorAll(".filter-buttons button");

const galleryCards =
    document.querySelectorAll(".gallery-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const filter =
            button.getAttribute("data-filter").toLowerCase();

        galleryCards.forEach(card => {

            if (
                filter === "all" ||
                card.classList.contains(filter)
            ) {
                card.style.display = "block";
            }
            else {
                card.style.display = "none";
            }

        });
    });

});


// =========================
// SEARCH FUNCTIONALITY
// =========================

const searchInput =
    document.getElementById("search-input");

if (searchInput) {

    searchInput.addEventListener("keyup", () => {

        const value =
            searchInput.value.toLowerCase();

        galleryCards.forEach(card => {

            const title =
                card.querySelector("h4")
                .textContent
                .toLowerCase();

            const category =
                card.querySelector("p")
                .textContent
                .toLowerCase();

            if (
                title.includes(value) ||
                category.includes(value)
            ) {
                card.style.display = "block";
            }
            else {
                card.style.display = "none";
            }

        });

    });

}


// =========================
// MOBILE MENU
// =========================

const menuBtn =
    document.querySelector(".menu-toggle");

const nav =
    document.querySelector("nav");

if (menuBtn) {

    menuBtn.addEventListener("click", () => {
        nav.classList.toggle("show");
    });

}

galleryCards.forEach((card, index) => {

    card.addEventListener("click", () => {

        lightbox.style.display = "flex";

        const img = card.querySelector("img");

        lightboxImg.src = img.src;

        currentIndex = index;
    });

});



/* professional navigation  */
const sections = document.querySelectorAll("header, section, footer");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});