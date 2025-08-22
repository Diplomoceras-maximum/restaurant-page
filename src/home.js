export default function loadHome() {
  // Get content container ID
  const content = document.querySelector("#content");

  // Create section for home tab
  const homeSection = document.createElement("div");
  homeSection.classList.add("home");

  // Create heading for the home tab
  const heading = document.createElement("h1");
  heading.textContent = "Ciao Bella";

  // Create description for the home tab
  const description = document.createElement("p");
  const items = ["Kebabs", "Burgers", "Pizza", "Wraps"];
  items.forEach((item, index) => {
    const span = document.createElement("span");
    span.textContent = item;
    description.appendChild(span);

    if (index < items.length - 1) {
      const dot = document.createElement("span");
      dot.classList.add("dot-separator");
      description.appendChild(dot);
    }
  });

  // Append home tab content to the home section
  homeSection.appendChild(heading);
  homeSection.appendChild(description);

  // Append home tab to the content container
  content.appendChild(homeSection);
}
