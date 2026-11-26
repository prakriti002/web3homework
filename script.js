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

// --- Week 12: Arrays and Loops ---

// Step 1: Render Hobby List dynamically using Array and for-loop (Required)
const hobbies = ['Photography', 'Music', 'Traveling', 'Web Development'];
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

// Step 2: Hobby Gallery (Extension Challenge)
const galleryImages = [
    'https://picsum.photos/400/300?random=1',
    'https://picsum.photos/400/300?random=2',
    'https://picsum.photos/400/300?random=3'
];

let currentIndex = 0;

const galleryImage = document.getElementById('gallery-image');
const nextBtn = document.getElementById('next-btn');

if (nextBtn && galleryImage) {
    nextBtn.addEventListener('click', () => {
        currentIndex++;

        // Reset back to index 0 when reaching the end of the array to prevent undefined error
        if (currentIndex >= galleryImages.length) {
            currentIndex = 0;
        }

        galleryImage.src = galleryImages[currentIndex];
    });
}