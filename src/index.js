import "./styles.css";
import loadHome from "./home";
import loadMenu from "./menu";
import loadAbout from "./about";
import loadContact from "./contact";

function clearContent() {
  const content = document.querySelector("#content");
  content.innerHTML = "";
}

function setActiveTab(buttonId) {
  const buttons = document.querySelectorAll("nav button");
  buttons.forEach((button) => button.classList.remove("active"));

  const activeButton = document.querySelector(buttonId);
  if (activeButton) {
    activeButton.classList.add("active");
  }
}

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

document.addEventListener("DOMContentLoaded", () => {
  loadHome();
  setActiveTab("#home-button");
  initialiseNavigationEvents();
});
