let menuBtn = document.querySelector(".menu-btn");
let nav = document.querySelector("nav");
let navLinks = document.querySelectorAll("nav a");
let sections = document.querySelectorAll("section[id]");
let galleryImages = document.querySelectorAll(".gallery img");
let contactForm = document.querySelector(".form form");
let heroButtons = document.querySelectorAll(".hero button");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");
});
// تختفي القائمه لما اضغط رابط معين 
navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
    });
});

//  تتبع السكشن لما اعمل سكرول
window.addEventListener("scroll", () => {
    scrollTopBtn.classList.toggle("show", window.scrollY > 400);
    changeActiveLink();
});

function changeActiveLink() {
    let currentSection = "";

    sections.forEach((section) => {
        let sectionTop = section.offsetTop - 130;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active-link");
        link.parentElement.classList.remove("nav-active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active-link");
            link.parentElement.classList.add("nav-active");
        }
    });
}
// زر يططلعني للهيرو
let scrollTopBtn = document.createElement("button");
scrollTopBtn.className = "scroll-top";
scrollTopBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
document.body.appendChild(scrollTopBtn);

scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth",
    });
});
//   بحجم اكبر light box لما اضغط على صورة بالمعرض تفتح داخل 
let lightbox = document.createElement("div");
lightbox.className = "lightbox";
lightbox.innerHTML = `
    <button class="lightbox-close"><i class="fa-solid fa-xmark"></i></button>
    <img src="" alt="Gallery image">
`;
document.body.appendChild(lightbox);

let lightboxImage = lightbox.querySelector("img");
let closeLightboxBtn = lightbox.querySelector(".lightbox-close");

galleryImages.forEach((image) => {
    image.addEventListener("click", () => {
        lightboxImage.src = image.src;
        lightbox.classList.add("show");
    });
});

closeLightboxBtn.addEventListener("click", closeLightbox);

lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

function closeLightbox() {
    lightbox.classList.remove("show");
}
// للفورم
contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    let oldMessage = contactForm.querySelector(".form-message");

    if (oldMessage) {
        oldMessage.remove();
    }

    let message = document.createElement("p");
    message.className = "form-message";
    message.textContent = "Thank you! Your message has been sent.";
    contactForm.appendChild(message);
    contactForm.reset();
});

heroButtons[0].addEventListener("click", () => {
    document.querySelector("#menue").scrollIntoView({ behavior: "smooth" });
});

heroButtons[1].addEventListener("click", () => {
    document.querySelector("#contact").scrollIntoView({ behavior: "smooth" });
});

changeActiveLink();
