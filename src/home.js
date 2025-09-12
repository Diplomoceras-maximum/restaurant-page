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
  const heroImage = document.createElement("img");
  heroImage.classList.add("hero-image");

  heroImage.src = heroImageSrc;
  heroImage.alt =
    "Sliced hot pizza on a wooden board surrounded with tomatoes and herbs.";

  // Create blurb for the home tab
  const blurb = document.createElement("div");

  const blurbTitle = document.createElement("h2");
  blurbTitle.textContent = "Welcome to Ciao Bella!";

  const blurbDescription = document.createElement("p");
  blurbDescription.textContent =
    "Your local go-to for fresh and delicious takeaway and delivery. Whether you're craving a hot pizza, juicy burgers, or tasty wraps, we've got something for everyone.";

  const blurbQuote = document.createElement("p");
  blurbQuote.textContent =
    "Always Fresh, Always Delicious - Just how you like it.";

  blurb.classList.add("blurb");
  blurb.appendChild(blurbTitle);
  blurb.appendChild(blurbDescription);
  blurb.appendChild(blurbQuote);

  // Create information section

  const informationSection = document.createElement("div");
  informationSection.classList.add("info-section-home");

  // Create small contact info section
  const contactInfoBox = document.createElement("div");
  contactInfoBox.classList.add("contact-info-small");

  const phoneNumber = document.createElement("p");
  phoneNumber.textContent = "01137 654321";
  phoneNumber.classList.add("phone-number-home");
  const addressLine = document.createElement("p");
  addressLine.textContent =
    "Unit 7, Mozzarella Enterprise, Cruststone Road, Saucebury, P1Z ZA1";
  addressLine.classList.add("address-home");

  // Create opening hours section for home tab
  const openingHours = document.createElement("div");
  openingHours.classList.add("opening-hours");

  const hoursTitleBox = document.createElement("div");
  hoursTitleBox.classList.add("hours-box");
  const openTitle = document.createElement("p");
  openTitle.textContent = "Open";
  const daysTitle = document.createElement("p");
  daysTitle.textContent = "7 DAYS";
  const weekTitle = document.createElement("p");
  weekTitle.textContent = "A WEEK";

  const hoursDateBox = document.createElement("div");
  hoursDateBox.classList.add("date-box");

  const weekDates = document.createElement("div");
  weekDates.classList.add("week-info");
  const weekDays = document.createElement("p");
  weekDays.textContent = "MON - THU:";
  const weekTimes = document.createElement("p");
  weekTimes.textContent = "4PM UNTIL 11:30PM";

  const weekendDates = document.createElement("div");
  weekendDates.classList.add("weekend-info");
  const weekendDays = document.createElement("p");
  weekendDays.textContent = "FRI - SUN:";
  const weekendTimes = document.createElement("p");
  weekendTimes.textContent = "4PM UNTIL MIDNIGHT";

  contactInfoBox.appendChild(phoneNumber);
  contactInfoBox.appendChild(addressLine);
  hoursTitleBox.appendChild(openTitle);
  hoursTitleBox.appendChild(daysTitle);
  hoursTitleBox.appendChild(weekTitle);
  weekDates.appendChild(weekDays);
  weekDates.appendChild(weekTimes);
  weekendDates.appendChild(weekendDays);
  weekendDates.appendChild(weekendTimes);
  hoursDateBox.appendChild(weekDates);
  hoursDateBox.appendChild(weekendDates);
  openingHours.appendChild(hoursTitleBox);
  openingHours.appendChild(hoursDateBox);

  informationSection.appendChild(contactInfoBox);
  informationSection.appendChild(openingHours);

  // Append home tab content to the home section
  homeSection.appendChild(heading);
  homeSection.appendChild(description);
  homeSection.appendChild(heroImage);
  homeSection.appendChild(blurb);
  homeSection.appendChild(informationSection);

  // Append home tab to the content container
  content.appendChild(homeSection);
}
