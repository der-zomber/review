
const FORMSPREE_ENDPOINT = "https://formspree.io/f/mljnaoog";

// 1. Generate Scattered Strawberry Background
const bgContainer = document.getElementById("strawberry-bg");
const strawberryCount = 24;

for (let i = 0; i < strawberryCount; i++) {
  const span = document.createElement("span");
  span.className = "bg-strawberry";
  span.textContent = "🍓";
  span.style.left = `${Math.random() * 96}%`;
  span.style.top = `${Math.random() * 96}%`;
  span.style.fontSize = `${20 + Math.random() * 20}px`;
  span.style.transform = `rotate(${Math.floor(Math.random() * 60 - 30)}deg)`;
  bgContainer.appendChild(span);
}

// 2. Interactive Star Rating
let selectedStars = 5;
const stars = document.querySelectorAll(".star");
const ratingCaption = document.getElementById("rating-caption");

const starMessages = {
  1: "Wait... did your finger slip? 👀",
  2: "Oof, harsh critic 😭",
  3: "Not bad, room for a sequel!",
  4: "Pretty great, almost perfect ✨",
  5: "5/5 — Instant classic, no notes! 💖"
};

function updateStars(value) {
  selectedStars = value;
  stars.forEach((star) => {
    star.classList.toggle("active", Number(star.dataset.value) <= value);
  });
  ratingCaption.textContent = starMessages[value];
}

stars.forEach((star) => {
  star.addEventListener("click", () => updateStars(Number(star.dataset.value)));
});
updateStars(5); // Default to 5 stars

// 3. Quality Check Sliders
const sliders = [
  { id: "vibes", label: "val-vibes" },
  { id: "humor", label: "val-humor" },
  { id: "company", label: "val-company" }
];

sliders.forEach(({ id, label }) => {
  const input = document.getElementById(id);
  const display = document.getElementById(label);
  input.addEventListener("input", () => {
    display.textContent = `${input.value}/10`;
  });
});

// 4. Highlight Pills
document.querySelectorAll(".pill").forEach((pill) => {
  pill.addEventListener("click", () => pill.classList.toggle("selected"));
});

// 5. Playful Dodging "Return Item" Button (Desktop + Mobile friendly)
const returnBtn = document.getElementById("return-btn");
const returnMsg = document.getElementById("return-msg");
let returnAttempts = 0;

const returnResponses = [
  "Store policy: all dates are final sale! 😤",
  "Nice try, no refunds available.",
  "Management has rejected your return request >:(",
  "You're stuck with me now, sorry! 🍓",
  "I see you're really thinking about it..."
];

function dodgeButton() {
  returnAttempts++;
  const msg = returnResponses[Math.min(returnAttempts - 1, returnResponses.length - 1)];
  returnMsg.textContent = msg;

  // Smaller horizontal jump on narrow screens so it stays visible
  const isMobile = window.innerWidth < 500;
  const maxX = isMobile ? 45 : 110;
  const maxY = isMobile ? 35 : 50;

  const randX = Math.floor(Math.random() * maxX * 2 - maxX);
  const randY = Math.floor(Math.random() * maxY * 2 - maxY);
  returnBtn.style.transform = `translate(${randX}px, ${randY}px)`;
}

// Desktop hover
returnBtn.addEventListener("mouseenter", dodgeButton);

// Mobile instant dodge on touch (prevents double-triggering with mouseenter/click)
returnBtn.addEventListener("touchstart", (e) => {
  e.preventDefault();
  dodgeButton();
}, { passive: false });

// Fallback for clicks
returnBtn.addEventListener("click", (e) => {
  e.preventDefault();
  dodgeButton();
});
// 6. Confetti Burst
function launchConfetti() {
  const container = document.getElementById("confetti-container");
  const icons = ["💖", "🍓", "✨", "💕", "🌸"];

  for (let i = 0; i < 36; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.textContent = icons[Math.floor(Math.random() * icons.length)];
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.animationDuration = `${2 + Math.random() * 2}s`;
    piece.style.animationDelay = `${Math.random() * 0.4}s`;
    container.appendChild(piece);

    setTimeout(() => piece.remove(), 4500);
  }
}


// Toggle calendar visibility based on "another-date" choice
const dateSuggestBox = document.getElementById("date-suggest");
const nextDateInput = document.getElementById("next-date");

document.querySelectorAll('input[name="another-date"]').forEach((radio) => {
  radio.addEventListener("change", () => {
    if (radio.value === "Yes! 🍓" && radio.checked) {
      dateSuggestBox.classList.remove("hidden");
    } else {
      dateSuggestBox.classList.add("hidden");
      nextDateInput.value = ""; // Clear date if she switches back
    }
  });
});

// 7. Submit Form & Send to Formspree
const form = document.getElementById("review-form");
const submitBtn = document.getElementById("submit-btn");
const reviewCard = document.getElementById("review-card");
const receiptCard = document.getElementById("receipt-card");
const receiptBody = document.getElementById("receipt-body");
const copyBtn = document.getElementById("copy-btn");

let latestReceiptText = "";

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  submitBtn.disabled = true;
  submitBtn.textContent = "Sending review... 💌";

  const selectedPills = Array.from(document.querySelectorAll(".pill.selected"))
    .map((p) => p.textContent);

  const anotherDateChoice = document.querySelector('input[name="another-date"]:checked').value;
  const pickedYes = anotherDateChoice.startsWith("Yes");
  const chosenDate = document.getElementById("next-date").value;

  const payload = {
    overall_rating: `${selectedStars}/5 stars`,
    food_and_vibes: `${document.getElementById("vibes").value}/10`,
    humor: `${document.getElementById("humor").value}/10`,
    company: `${document.getElementById("company").value}/10`,
    highlights: selectedPills.length ? selectedPills.join(", ") : "None selected",
    review: document.getElementById("review-text").value.trim(),
    another_date: anotherDateChoice,
    suggested_next_date: pickedYes ? (chosenDate || "TBD") : "N/A"
  };

  // Send to Formspree (if endpoint is configured)
  if (!FORMSPREE_ENDPOINT.includes("YOUR_FORM_ID")) {
    try {
      await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      });
    } catch (err) {
      console.error("Form submission error:", err);
    }
  }

  // Build Official Date Receipt
  const receiptLines = [
    "=== DATE NIGHT RECEIPT ===",
    `Rating:       ${"★".repeat(selectedStars)}${"☆".repeat(5 - selectedStars)} (${selectedStars}/5)`,
    `Food & Vibes: ${payload.food_and_vibes}`,
    `Humor:        ${payload.humor}`,
    `Company:      ${payload.company}`,
    `Highlights:   ${payload.highlights}`,
    `--------------------------`,
    `Review:`,
    `"${payload.review}"`,
    `--------------------------`,
    `Date #2?:     ${payload.another_date}`
  ];

  if (pickedYes) {
    receiptLines.push(`Next date:    ${chosenDate || "TBD"}`);
  }

  receiptLines.push("==========================");
  latestReceiptText = receiptLines.join("\n");

  receiptBody.textContent = latestReceiptText;
  reviewCard.classList.add("hidden");
  receiptCard.classList.remove("hidden");
  launchConfetti();
});

// 8. Copy Receipt Backup Button
copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(latestReceiptText);
    copyBtn.textContent = "Copied! ✓";
    setTimeout(() => (copyBtn.textContent = "Copy Receipt 📋"), 2000);
  } catch {
    copyBtn.textContent = "Select & copy above";
  }
});