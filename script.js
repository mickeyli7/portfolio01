// Update footer year automatically
document.getElementById("year").textContent = new Date().getFullYear();

// Optional: handle contact form submission
document.getElementById("contact-form").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Thank you for reaching out! (Form not connected yet)");
});
// Highlight active section in navbar
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 100; // offset for navbar height
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href").includes(current)) {
            link.classList.add("active");
        }
    });
});


// Scroll fade-in
const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
    threshold: 0.1, // 10% of element is visible
    rootMargin: "0px 0px -50px 0px"
};

const appearOnScroll = new IntersectionObserver(function (entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('show'); // add show class to trigger fade-in
        observer.unobserve(entry.target);   // stop observing once visible
    });
}, appearOptions);

faders.forEach(fader => {
    appearOnScroll.observe(fader);
});



