// Import CSS file
import "./styles.css";

// Import tab JS files
import loadHome from "./home";
import loadMenu from "./menu";
import loadAbout from "./about";
import loadContact from "./contact";

// Function to clear the content of the content container
function clearContent() {
  const content = document.querySelector("#content");
  content.innerHTML = "";
}

// Function that sets the active tab on the page
function setActiveTab(buttonId) {
  const buttons = document.querySelectorAll("nav button");
  buttons.forEach((button) => button.classList.remove("active"));

  const activeButton = document.querySelector(buttonId);
  if (activeButton) {
    activeButton.classList.add("active");
  }
}

// Function that adds event listeners to the tab buttons
function initialiseNavigationEvents() {
  document.querySelector("#home-button").addEventListener("click", () => {
    clearContent();
    loadHome();
    setActiveTab("#home-button");
  });

  document.querySelector("#menu-button").addEventListener("click", () => {
    clearContent();
    loadMenu();
    setActiveTab("#menu-button");
  });

  document.querySelector("#about-button").addEventListener("click", () => {
    clearContent();
    loadAbout();
    setActiveTab("#about-button");
  });

  document.querySelector("#contact-button").addEventListener("click", () => {
    clearContent();
    loadContact();
    setActiveTab("#contact-button");
  });
}

// Event listener that sets the initial state when the DOM has loaded
document.addEventListener("DOMContentLoaded", () => {
  loadHome();
  setActiveTab("#home-button");
  initialiseNavigationEvents();
});
