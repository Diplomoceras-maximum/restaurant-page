export default function loadAbout() {
  // Get content container ID
  const content = document.querySelector("#content");

  // Create section for about tab
  const aboutSection = document.createElement("div");
  aboutSection.classList.add("about");

  // Create heading for about tab
  const heading = document.createElement("h2");
  heading.textContent = "About Us";

  // Create text for about tab
  const text = document.createElement("p");
  text.textContent =
    "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptate id eligendi veritatis ipsam, libero minima!";

  // Append tab content to the about section
  aboutSection.appendChild(heading);
  aboutSection.appendChild(text);

  // Append about section to the content container
  content.appendChild(aboutSection);
}
