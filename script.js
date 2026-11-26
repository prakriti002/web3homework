// --- Week 10: Time-based Greeting & Age Calculator ---
let userName = prompt("What is your name?");
let currentHour = new Date().getHours();

if (currentHour < 12) {
    console.log("Good morning, " + userName + "!");
} else if (currentHour < 18) {
    console.log("Good afternoon, " + userName + "!");
} else {
    console.log("Good evening, " + userName + "!");
}

let birthYear = prompt("What year were you born?");
let age = 2026 - birthYear;
let daysLived = age * 365;

console.log("You have lived for approximately " + daysLived + " days!");

if (age >= 18) {
    console.log("You are an adult.");
} else {
    console.log("You are a minor.");
}

// --- Week 11: DOM Selection & Dynamic Event Handling ---
const themeToggleBtn = document.querySelector("#theme-toggle");

if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", function () {
        // Toggles light mode on/off
        document.body.classList.toggle("light-mode");

        // Switch button label accordingly
        if (document.body.classList.contains("light-mode")) {
            themeToggleBtn.textContent = "🌙 Dark Mode";
        } else {
            themeToggleBtn.textContent = "☀️ Light Mode";
        }
    });
}

// --- Week 12 & 13: Arrays, Loops & Synchronized Gallery ---

// Step 1: Render Hobby List dynamically using Array and for-loop (Required)
const hobbies = [
    "Music: Listening to music to relax and unwind",
    "Travelling: Exploring new places and cultures",
    "Sketching: Drawing creative ideas and scenes",
    "Photography: Capturing moments and scenery"
];
const listContainer = document.getElementById('hobby-list');

if (listContainer) {
    const ul = document.createElement('ul');

    for (let i = 0; i < hobbies.length; i++) {
        const li = document.createElement('li');
        li.textContent = hobbies[i];
        ul.appendChild(li);
    }

    listContainer.appendChild(ul);
}

// Step 2 & Week 13: Two-Array Parallel Sync for Gallery Image and Description
const galleryImages = [
    'https://picsum.photos/400/300?random=1',
    'https://picsum.photos/400/300?random=2',
    'https://picsum.photos/400/300?random=3',
    'https://picsum.photos/400/300?random=4'
];

let currentIndex = 0;

const galleryImage = document.getElementById('gallery-image');
const galleryDesc = document.getElementById('gallery-desc');
const nextBtn = document.getElementById('next-btn');

// Initialize description with index 0
if (galleryDesc) {
    galleryDesc.textContent = hobbies[currentIndex];
}

if (nextBtn && galleryImage && galleryDesc) {
    nextBtn.addEventListener('click', () => {
        currentIndex++;

        // Reset back to index 0 when reaching the end of the array
        if (currentIndex >= galleryImages.length) {
            currentIndex = 0;
        }

        // Keep image source and hobby description synchronized
        galleryImage.src = galleryImages[currentIndex];
        galleryDesc.textContent = hobbies[currentIndex];
    });
}