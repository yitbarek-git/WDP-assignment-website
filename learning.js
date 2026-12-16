

// Get all the elements we need from the webpage
const menuButton = document.getElementById("menu-btn");     // The hamburger menu button
const navigationMenu = document.querySelector("nav");       // The navigation menu itself
const logo = document.querySelector(".logo");               // The website logo
const profileSection = document.querySelector(".profile");  // The profile section

// When someone clicks the hamburger menu button
menuButton.addEventListener("click", function(event) {
  // Stop this click from closing the menu immediately
  event.stopPropagation();
  
  // Toggle means: if it's there, remove it; if it's not, add it
  navigationMenu.classList.toggle("active");     // Show or hide the menu
  menuButton.classList.toggle("open");           // Change hamburger to X shape
  
  // If menu is open, push the profile down so menu doesn't cover it
  if (navigationMenu.classList.contains("active")) {
    // Get the height of the menu and move profile down by that much
    profileSection.style.marginTop = navigationMenu.scrollHeight + "px";
  } else {
    // If menu is closed, put profile back to normal position
    profileSection.style.marginTop = "0";
  }
});


// Listen for clicks anywhere on the page
document.addEventListener("click", function(event) {
  // Check if the click happened outside the header (which contains our menu)
  const header = document.querySelector(".header");
  
  if (!header.contains(event.target)) {
    // Click was outside - close the menu
    navigationMenu.classList.remove("active");   // Hide the menu
    menuButton.classList.remove("open");         // Change X back to hamburger
    profileSection.style.marginTop = "0";        // Move profile back up
  }
});


// Listen for scrolling on the whole page
window.addEventListener("scroll", function() {
  // Only do this on mobile screens (width 1000px or less)
  if (window.innerWidth <= 1000) {
    // Close the menu when user starts scrolling
    navigationMenu.classList.remove("active");   // Hide the menu
    menuButton.classList.remove("open");         // Change X back to hamburger
    profileSection.style.marginTop = "0";        // Move profile back up
  }
  
  // Make the logo fade away when scrolling down
  if (window.scrollY > 100) {  // If scrolled more than 100 pixels
    logo.style.opacity = "0";                    // Make logo invisible
    logo.style.pointerEvents = "none";           // Can't click on invisible logo
  } else {
    logo.style.opacity = "1";                    // Make logo visible again
    logo.style.pointerEvents = "auto";           // Logo can be clicked again
  }
});


// Get the span where the typing text will appear
const typingSpan = document.querySelector(".typing-text span");

// List of words to cycle through
const wordsToType = [
  "Web Developer",
  "Web Designer", 
  "Content Creator",
  "Video Editor",
  "Digital Marketer"
];

// Track where we are in the animation
let currentWordIndex = 0;      // Which word we're on (0 = first word)
let currentCharIndex = 0;       // Which character we're up to
let isDeleting = false;         // Are we deleting or typing?

// This function handles the typing effect
function typeWriterEffect() {
  // Get the current word we're working on
  const currentWord = wordsToType[currentWordIndex];
  
  // Show the word up to the current character
  typingSpan.textContent = currentWord.substring(0, currentCharIndex);

  // If we're not deleting, we're typing
  if (!isDeleting) {
    // Add one more character
    currentCharIndex++;
    
    // If we've typed the whole word
    if (currentCharIndex > currentWord.length) {
      isDeleting = true;                       // Switch to deleting mode
      setTimeout(typeWriterEffect, 2000);      // Pause for 2 seconds
      return;                                   // Stop here and wait
    }
  } 
  // If we're deleting
  else {
    // Remove one character
    currentCharIndex--;
    
    // If we've deleted the whole word
    if (currentCharIndex === 0) {
      isDeleting = false;                       // Switch to typing mode
      currentWordIndex++;                        // Move to next word
      
      // If we're at the end of the list, go back to the beginning
      if (currentWordIndex >= wordsToType.length) {
        currentWordIndex = 0;
      }
    }
  }
  
  // Speed: deleting is faster (80ms) than typing (150ms)
  const typingSpeed = isDeleting ? 80 : 150;
  
  // Call this function again after a delay
  setTimeout(typeWriterEffect, typingSpeed);
}

// Start the typing animation when the page loads
typeWriterEffect();

const themeToggle = document.getElementById("theme-toggle");  // Sun/moon button
const body = document.body;                                    // The whole page

// Check if user previously chose light mode (saved in browser storage)
if (localStorage.getItem("theme") === "light") {
  // Add the light class to the body (changes colors)
  body.classList.add("light");
  
  // Change icon from moon to sun (since we're in light mode)
  themeToggle.classList.replace("fa-moon", "fa-sun");
}

// When someone clicks the theme toggle button
themeToggle.addEventListener("click", function() {
  // Toggle the light class on the body
  body.classList.toggle("light");
  
  // Check if we're now in light mode
  const isLightMode = body.classList.contains("light");
  
  // Update the icon based on the mode
  if (isLightMode) {
    // Light mode: show sun icon
    themeToggle.classList.remove("fa-moon");
    themeToggle.classList.add("fa-sun");
  } else {
    // Dark mode: show moon icon
    themeToggle.classList.remove("fa-sun");
    themeToggle.classList.add("fa-moon");
  }
  
  // Save the user's preference in browser storage
  localStorage.setItem("theme", isLightMode ? "light" : "dark");
});


// Get all elements that should fade in when scrolled to
const elementsToReveal = document.querySelectorAll(".reveal");

// This function checks if elements are visible and reveals them
function checkRevealOnScroll() {
  // Get the height of the browser window
  const windowHeight = window.innerHeight;
  
  // Go through each element that should be revealed
  elementsToReveal.forEach(function(element) {
    // Get the element's position relative to the viewport
    const elementPosition = element.getBoundingClientRect().top;
    
    // If the element is close to being visible (within 50px of viewport)
    if (elementPosition < windowHeight - 50) {
      // Add the active class which makes it fade in
      element.classList.add("active");
    }
  });
}

// Run the reveal check when the user scrolls
window.addEventListener("scroll", checkRevealOnScroll);

// Run the reveal check when the page first loads
window.addEventListener("load", checkRevealOnScroll);

// Also run it immediately (in case load event already happened)
checkRevealOnScroll();