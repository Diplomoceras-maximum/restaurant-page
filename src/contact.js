export default function loadContact() {
  const content = document.querySelector("#content");

  const contactSection = document.createElement("div");
  contactSection.classList.add("contact");

  const heading = document.createElement("h2");
  heading.textContent = "Contact Us";

  const phone = document.createElement("p");
  phone.textContent = "00000 000000";

  const email = document.createElement("p");
  email.textContent = "blank@gmail.com";

  const address = document.createElement("p");
  address.textContent = "000 Blank Road, Unknown City, WhoKnows";

  contactSection.appendChild(heading);
  contactSection.appendChild(phone);
  contactSection.appendChild(email);
  contactSection.appendChild(address);
  content.appendChild(contactSection);
}
