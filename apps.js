const phrases = [
    "Breaking news from around the world...",
    "Analyzing global events in real-time...",
    "Uncovering stories that matter...",
    "Tracking politics, economics, and more...",
    "Your daily dose of international headlines..."
];

let currentPhrase = 0;
let currentChar = 0;
let isDeleting = false;
const textElement = document.getElementById("text");

function typeLoop() {
    const fullText = phrases[currentPhrase];

    if (isDeleting) {
        currentChar--;
    } else {
        currentChar++;
    }

    textElement.innerText = fullText.substring(0, currentChar);

    if (currentChar === fullText.length) {
        isDeleting = true;
        setTimeout(typeLoop, 2000);
    } else if (isDeleting && currentChar === 0) {
        isDeleting = false;
        currentPhrase = (currentPhrase + 1) % phrases.length;
        setTimeout(typeLoop, 300);
    } else {
        setTimeout(typeLoop, isDeleting ? 50 : 100);
    }
}

typeLoop();
