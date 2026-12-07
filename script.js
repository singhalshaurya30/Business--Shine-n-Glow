// script.js - interactivity for Shine and Glow Beauty and Wellness

// ---------- 1. Mobile menu toggle (Module 7.2, 7.3, 7.4) ----------
const menuButton = document.getElementById("menu-button");
const mainMenu = document.getElementById("main-menu");

if (menuButton !== null) {
    menuButton.addEventListener("click", function () {
        mainMenu.classList.toggle("open");
    });
}

// ---------- 2. Reviews slider on home page (Module 6.5, 6.8, 7.5) ----------
const reviews = [
    {
        author: "Mona Maheshwari",
        meta: "Local Guide · Regular customer since 10 years",
        quote: "I’m the regular customer since 10years. Best parlour in sector 5."
    },
    {
        author: "Himani Kandpal",
        meta: "Google Review · Bridal client",
        quote: "Booked her for my wedding... and I am glad I made this decision. She is well experienced and has a very good handwork. A perfect place for Good work which is budget friendly. ABSOLUTELY RECOMMENDED!"
    },
    {
        author: "Niku Singhal",
        meta: "Local Guide · 19 reviews",
        quote: "I absolutely love the services at this beauty parlour! The staff is always professional and friendly, making each visit a relaxing experience. From haircuts to facials, they offer a wide range of services, all done with great attention to detail."
    },
    {
        author: "Saloni Sharma",
        meta: "Google Review · Pre-bridal client",
        quote: "I took the prebridal services here which included hair spa, waxing, facials, pedicure and body bleaching. All the services were very good. The beauty artist did an excellent work."
    },
    {
        author: "Mahima Chauhan",
        meta: "Google Review · 7 reviews",
        quote: "Shine and glow is a one stop destination... as it was my first time and I’m genuinely amazed by their beauty services. And the best part is owner is very sweet and understands your cause and the staff was too polite and helpful."
    },
    {
        author: "Aanya Cruzze",
        meta: "Google Review · 10 reviews",
        quote: "Great work and behaviour. Once you visit, won’t go anywhere."
    },
    {
        author: "Muskan Soni",
        meta: "Google Review · 2 reviews",
        quote: "Thank you so much Shine n Glow wonderful job. Really you & your entire team work very dedicated, very friendly and so much supportive."
    }
];

let currentReview = 0;
let isPaused = false;

const reviewBox = document.getElementById("review-box");
const reviewCounter = document.getElementById("review-counter");
const reviewQuote = document.getElementById("review-quote");
const reviewAuthor = document.getElementById("review-author");
const reviewMeta = document.getElementById("review-meta");
const reviewPrev = document.getElementById("review-prev");
const reviewNext = document.getElementById("review-next");

function showReview() {
    const review = reviews[currentReview];
    reviewCounter.textContent = `Review ${currentReview + 1} of ${reviews.length}`;
    reviewQuote.textContent = review.quote;
    reviewAuthor.textContent = review.author;
    reviewMeta.textContent = review.meta;
}

function nextReview() {
    currentReview = (currentReview + 1) % reviews.length;
    showReview();
}

function previousReview() {
    currentReview = (currentReview - 1 + reviews.length) % reviews.length;
    showReview();
}

if (reviewQuote !== null) {
    reviewNext.addEventListener("click", nextReview);
    reviewPrev.addEventListener("click", previousReview);

    // Pause auto-advance while the user hovers over the review box
    reviewBox.addEventListener("mouseover", function () {
        isPaused = true;
    });

    setInterval(function () {
        if (!isPaused) {
            nextReview();
        }
    }, 8000);
}

// ---------- 3. Brand filter on services page (Module 7.2, 7.3, 7.5) ----------
const brandFilters = document.getElementById("brand-filters");

if (brandFilters !== null) {
    brandFilters.addEventListener("click", function (e) {
        const chosen = e.target.getAttribute("data-filter");

        if (chosen === null) {
            return;
        }

        const buttons = document.querySelectorAll("#brand-filters button");
        for (const button of buttons) {
            button.classList.remove("active");
        }
        e.target.classList.add("active");

        const cards = document.querySelectorAll(".brand-card");
        for (const card of cards) {
            if (chosen === "all" || card.classList.contains(chosen)) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        }
    });
}

// ---------- 4. WhatsApp contact form (Module 6.3, 7.4) ----------
const contactForm = document.getElementById("contact-form");

if (contactForm !== null) {
    let queryType = "Booking Query";

    document.getElementById("query-type").addEventListener("click", function (e) {
        if (e.target.value !== undefined) {
            queryType = e.target.value;
        }
    });

    contactForm.addEventListener("submit", function () {
        const name = document.getElementById("visitor-name").value.trim();
        const phone = document.getElementById("visitor-phone").value.trim();
        const serviceInput = document.getElementById("visitor-text");
        const serviceText = serviceInput.value.trim();
        const formNote = document.getElementById("form-note");

        formNote.textContent = "Opening WhatsApp with your message...";
        serviceInput.value = `Hello Shine and Glow, this is a ${queryType}. Name: ${name}. Phone: ${phone}. Service: ${serviceText}`;
    });
}