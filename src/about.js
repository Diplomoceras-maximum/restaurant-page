export default function loadAbout() {
  const content = document.querySelector("#content");

  const aboutSection = document.createElement("div");
  aboutSection.classList.add("about");

  const heading = document.createElement("h2");
  heading.textContent = "About Us";

  const text = document.createElement("p");
  text.textContent =
    "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptate id eligendi veritatis ipsam, libero minima!";

  aboutSection.appendChild(heading);
  aboutSection.appendChild(text);
  content.appendChild(aboutSection);
}
