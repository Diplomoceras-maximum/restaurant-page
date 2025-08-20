export default function loadHome() {
  // Get content container ID
  const content = document.querySelector("#content");

  // Create section for home tab
  const homeSection = document.createElement("div");
  homeSection.classList.add("home");

  // Create heading for the home tab
  const heading = document.createElement("h1");
  heading.textContent = "Welcome to our Restaurant";

  // Create description for the home tab
  const description = document.createElement("p");
  description.textContent =
    "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptate id eligendi veritatis ipsam, libero minima!";

  // Append home tab content to the home section
  homeSection.appendChild(heading);
  homeSection.appendChild(description);

  // Append home tab to the content container
  content.appendChild(homeSection);
}
