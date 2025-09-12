import mapImage from "./images/map.png";

export default function loadContact() {
  // Get content container ID
  const content = document.querySelector("#content");

  // Create section for contact tab
  const contactSection = document.createElement("div");
  contactSection.classList.add("contact");

  // Create heading for contact tab
  const heading = document.createElement("h2");
  heading.textContent = "Contact Us";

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

  // Create a map section for the contact page
  const mapWrapper = document.createElement("div");
  mapWrapper.classList.add("map-wrapper");

  const mapLocation = document.createElement("img");
  mapLocation.src = mapImage;
  mapLocation.alt = "Map showing the location of Ciao Bella.";
  mapLocation.classList.add("map-image");

  const pin = document.createElement("div");
  pin.classList.add("map-pin");
  pin.title = "We are here!";

  const mapSlogan = document.createElement("div");
  mapSlogan.classList.add("map-slogan");

  const sloganPartOne = document.createElement("p");
  sloganPartOne.textContent = "Find us";

  const sloganPartTwo = document.createElement("p");
  sloganPartTwo.textContent = "here!";

  mapSlogan.appendChild(sloganPartOne);
  mapSlogan.appendChild(sloganPartTwo);

  mapWrapper.appendChild(mapLocation);
  mapWrapper.appendChild(pin);
  mapWrapper.appendChild(mapSlogan);

  // Create contact form section
  const formContainer = document.createElement("div");
  formContainer.classList.add("contact-form-container");

  const form = document.createElement("form");
  form.classList.add("contact-form");

  const formHeading = document.createElement("h3");
  formHeading.classList.add("form-heading");
  formHeading.textContent = "Leave a Message";

  const nameLabel = document.createElement("label");
  nameLabel.textContent = "Name";
  nameLabel.setAttribute("for", "name");
  const nameInput = document.createElement("input");
  nameInput.type = "text";
  nameInput.id = "name";
  nameInput.name = "name";
  nameInput.autocomplete = "off";
  nameInput.required = true;

  const emailLabel = document.createElement("label");
  emailLabel.textContent = "Email";
  emailLabel.setAttribute("for", "email");
  const emailInput = document.createElement("input");
  emailInput.type = "email";
  emailInput.id = "email";
  emailInput.name = "email";
  emailInput.autocomplete = "off";
  emailInput.required = true;

  const messageLabel = document.createElement("label");
  messageLabel.textContent = "Message";
  messageLabel.setAttribute("for", "message");
  const messageInput = document.createElement("textarea");
  messageInput.id = "message";
  messageInput.name = "message";
  messageInput.rows = "5";
  messageInput.autocomplete = "off";
  messageInput.required = true;

  const submitButton = document.createElement("button");
  submitButton.type = "submit";
  submitButton.textContent = "Send";

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    form.reset();
  });

  // Append elements to form
  form.appendChild(formHeading);
  form.appendChild(nameLabel);
  form.appendChild(nameInput);
  form.appendChild(emailLabel);
  form.appendChild(emailInput);
  form.appendChild(messageLabel);
  form.appendChild(messageInput);
  form.appendChild(submitButton);

  formContainer.appendChild(form);

  // Append page content to the contact section
  contactSection.appendChild(heading);
  contactSection.appendChild(informationSection);
  contactSection.appendChild(mapWrapper);
  contactSection.appendChild(formContainer);

  // Append contact section to the content container
  content.appendChild(contactSection);
}
