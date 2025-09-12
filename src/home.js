import heroImageSrc from "./images/heroimage.jpg";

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

  //Create image for the home tab
  const heroimage = document.createElement("img");
  heroimage.classList.add("hero-image");

  heroimage.src = heroImageSrc;

  // Create blurb for the home tab
  const blurb = document.createElement("div");

  const blurbtitle = document.createElement("h2");
  blurbtitle.textContent = "Welcome to Ciao Bella...";

  const blurbdescription = document.createElement("p");
  blurbdescription.textContent =
    "Your local go-to for fresh and delicious takeaway and delivery. Whether you're craving a hot pizza, juicy burgers, or tasty wraps, we've got something for everyone.";

  const blurbquote = document.createElement("p");
  blurbquote.textContent =
    "Always Fresh, Always Delicious - Just how you like it.";

  blurb.classList.add("blurb");
  blurb.appendChild(blurbtitle);
  blurb.appendChild(blurbdescription);
  blurb.appendChild(blurbquote);

  // Append home tab content to the home section
  homeSection.appendChild(heading);
  homeSection.appendChild(description);
  homeSection.appendChild(heroimage);
  homeSection.appendChild(blurb);

  // Append home tab to the content container
  content.appendChild(homeSection);
}
