// 1. Two-Array Parallel Sync Setup
const hobbyImages = [
  "https://images.unsplash.com/photo-1652260957608-927b3320c705?w=600&auto=format&fit=crop&q=60", // Image 1
  "https://images.unsplash.com/photo-1472745433479-4556f22e32c2?w=600&auto=format&fit=crop&q=60", // Image 2
  "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&auto=format&fit=crop&q=60"  // Image 3
];

const hobbyDescriptions = [
  "Cooking & Culinary Arts 🍳",
  "Reading & Creative Writing 📚",
  "Immersive Gaming Sessions 🎮"
];

// Tracking standard variable index
let currentIndex = 0;

// Selecting DOM structural target handles
const galleryImg = document.getElementById("gallery-img");
const galleryDesc = document.getElementById("gallery-desc");
const nextBtn = document.getElementById("next-btn");

// 2. Next Button Click Loop Handler
if (nextBtn && galleryImg) {
  nextBtn.addEventListener("click", function() {
    currentIndex = currentIndex + 1;

    // Reset back to start if index reaches length bound limits
    if (currentIndex >= hobbyImages.length) {
        currentIndex = 0; 
    }

    // Synchronize both components simultaneously using the exact same index pointer
    galleryImg.src = hobbyImages[currentIndex];
    if (galleryDesc) {
      galleryDesc.textContent = hobbyDescriptions[currentIndex];
    }
    
    console.log("Synced Gallery Index Update:", currentIndex);
  });
}

// 3. Theme Toggle Functionality
const themeBtn = document.querySelector("#theme-toggle");

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeBtn.textContent = "🌙 Dark Mode";
    } else {
        themeBtn.textContent = "☀️ Light Mode";
    }
  });
}

// 4. Secret Message Display Logic
const msgBtn = document.getElementById("msg-btn");
const secretText = document.getElementById("secret-text");

if (msgBtn && secretText) {
  msgBtn.addEventListener("click", () => {
      if (secretText.style.display === "none" || secretText.style.display === "") {
          secretText.style.display = "block";
          msgBtn.textContent = "Hide Secret Message";
      } else {
          secretText.style.display = "none";
          msgBtn.textContent = "Show Secret Message";
      }
  });
}

console.log('Script loaded successfully!');console.log('Hello!');
