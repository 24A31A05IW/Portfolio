/* ==========================================
   PORTFOLIO JAVASCRIPT
========================================== */

// ==========================
// Theme Switcher
// ==========================

const themeButton = document.getElementById("theme-toggle");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeButton.innerHTML = '<i class="fa-solid fa-sun"></i>';
}

themeButton.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");

        themeButton.innerHTML =
            '<i class="fa-solid fa-sun"></i>';

    } else {

        localStorage.setItem("theme", "light");

        themeButton.innerHTML =
            '<i class="fa-solid fa-moon"></i>';

    }

});

// ==========================
// Typing Animation
// ==========================

const roles = [

    "Software Developer",

    "AI & Automation Enthusiast",

    "Writer",

    "Visual Designer"

];

const typingElement =
    document.getElementById("typing-text");

let roleIndex = 0;

let letterIndex = 0;

let deleting = false;

function typeRole() {

    const currentRole = roles[roleIndex];

    if (!deleting) {

        typingElement.textContent =
            currentRole.substring(0, letterIndex++);

        if (letterIndex > currentRole.length) {

            deleting = true;

            setTimeout(typeRole, 1700);

            return;

        }

    } else {

        typingElement.textContent =
            currentRole.substring(0, letterIndex--);

        if (letterIndex < 0) {

            deleting = false;

            roleIndex++;

            if (roleIndex >= roles.length) {

                roleIndex = 0;

            }

        }

    }

    setTimeout(typeRole, deleting ? 45 : 90);

}

typeRole();

// ==========================
// Scroll Progress Bar
// ==========================

const progressBar =
    document.querySelector(".progress-bar");

window.addEventListener("scroll", () => {

    const scrollTop =
        document.documentElement.scrollTop;

    const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =
        (scrollTop / height) * 100;

    progressBar.style.width =
        progress + "%";

});

// ==========================
// Back To Top
// ==========================

const backToTop =
    document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ==========================
// Mobile Menu
// ==========================

const hamburger =
    document.querySelector(".hamburger");

const navLinks =
    document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

document.querySelectorAll(".nav-links a")
.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});

// ==========================
// Active Navigation
// ==========================

const sections =
    document.querySelectorAll("section");

const navigation =
    document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 120;

        if (pageYOffset >= top) {

            current = section.getAttribute("id");

        }

    });

    navigation.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// ==========================
// Reveal Animation
// ==========================

const revealElements = document.querySelectorAll(

    ".section, .project-card, .skill-card, .highlight-card, .design-card, .writing-card, .credential-card, .contact-card"

);

const observer = new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("active");

}

});

},

{

threshold:.15

}

);

revealElements.forEach(item=>{

item.classList.add("reveal");

observer.observe(item);

});

// ==========================
// Smooth Anchor Scroll
// ==========================

document.querySelectorAll('a[href^="#"]')

.forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

const target=document.querySelector(

this.getAttribute("href")

);

target.scrollIntoView({

behavior:"smooth"

});

});

});

// ==========================
// Hero Card Tilt
// ==========================

const heroCard =
document.querySelector(".glass-card");

heroCard.addEventListener("mousemove",(e)=>{

const rect=
heroCard.getBoundingClientRect();

const x=
e.clientX-rect.left;

const y=
e.clientY-rect.top;

const rotateY=
((x/rect.width)-0.5)*14;

const rotateX=
((y/rect.height)-0.5)*-14;

heroCard.style.transform=

`perspective(900px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)`;

});

heroCard.addEventListener("mouseleave",()=>{

heroCard.style.transform=

"perspective(900px) rotateX(0) rotateY(0)";

});

// ==========================
// Current Year
// ==========================

const footer =
document.querySelector("footer p");

footer.innerHTML =
footer.innerHTML.replace(

"2026",

new Date().getFullYear()

);

console.log(

"%cPortfolio by Vennela Keerthika",

"color:#6C63FF;font-size:18px;font-weight:bold;"

);

console.log(

"Designed & Developed with ❤️"

);