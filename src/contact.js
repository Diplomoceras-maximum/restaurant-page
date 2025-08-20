export default function loadContact() {
  // Get content container ID
  const content = document.querySelector("#content");

  // Create section for contact tab
  const contactSection = document.createElement("div");
  contactSection.classList.add("contact");

  // Create heading for contact tab
  const heading = document.createElement("h2");
  heading.textContent = "Contact Us";

  // Create textbox for phone number
  const phone = document.createElement("p");
  phone.textContent = "00000 000000";

  // Create textbox for email
  const email = document.createElement("p");
  email.textContent = "blank@gmail.com";

  // Create textbox for address
  const address = document.createElement("p");
  address.textContent = "000 Blank Road, Unknown City, WhoKnows";

  // Append contact info to the contact section
  contactSection.appendChild(heading);
  contactSection.appendChild(phone);
  contactSection.appendChild(email);
  contactSection.appendChild(address);

  // Append contact section to the content container
  content.appendChild(contactSection);
}
