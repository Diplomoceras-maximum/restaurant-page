export default function loadHome() {
  const content = document.querySelector("#content");

  const homeSection = document.createElement("div");
  homeSection.classList.add("home");

  const heading = document.createElement("h1");
  heading.textContent = "Welcome to our Restaurant";

  const description = document.createElement("p");
  description.textContent =
    "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptate id eligendi veritatis ipsam, libero minima!";

  homeSection.appendChild(heading);
  homeSection.appendChild(description);
  content.appendChild(homeSection);
}
