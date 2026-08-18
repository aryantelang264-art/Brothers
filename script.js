// ================= MOBILE MENU =================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {
        menuBtn.textContent = "✕";
    } else {
        menuBtn.textContent = "☰";
    }
});


// Close menu after clicking a link

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuBtn.textContent = "☰";

    });

});


// ================= BOOKING FORM =================

const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");

bookingForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const brand = document.getElementById("brand").value;
    const repair = document.getElementById("repair").value;
    const message = document.getElementById("message").value.trim();


    // Basic phone validation

    if (!/^[0-9]{10}$/.test(phone)) {

        formMessage.textContent =
            "Please enter a valid 10-digit phone number.";

        formMessage.style.color = "#dc2626";

        return;
    }


    // Create WhatsApp message

    const whatsappMessage =
        `Hello FixZone,%0A%0A` +
        `I want to book a mobile repair.%0A%0A` +
        `Name: ${encodeURIComponent(name)}%0A` +
        `Phone: ${encodeURIComponent(phone)}%0A` +
        `Brand: ${encodeURIComponent(brand)}%0A` +
        `Repair: ${encodeURIComponent(repair)}%0A` +
        `Problem: ${encodeURIComponent(message)}`;


    // Your shop WhatsApp number

    const shopWhatsApp = "919699296001";

    const whatsappURL = `https://wa.me/${shopWhatsApp}?text=${whatsappMessage}`;

    window.open(whatsappURL, "_blank");
    formMessage.textContent =
        "Opening WhatsApp...";

    formMessage.style.color = "#16a34a";


    setTimeout(() => {

        window.open(whatsappURL, "_blank");

        bookingForm.reset();

    }, 700);

});


// ================= SCROLL ANIMATION =================

const cards = document.querySelectorAll(
    ".service-card, .process-card, .contact-card, .feature"
);


const observer = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";

                entry.target.style.transform =
                    "translateY(0)";

            }

        });

    },
    {
        threshold: 0.15
    }
);


cards.forEach(card => {

    card.style.opacity = "0";

    card.style.transform = "translateY(25px)";

    card.style.transition =
        "opacity 0.6s ease, transform 0.6s ease";

    observer.observe(card);

});