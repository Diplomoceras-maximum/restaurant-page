export default function loadMenu() {
  const content = document.querySelector("#content");

  const menuSection = document.createElement("div");
  menuSection.classList.add("menu");

  const heading = document.createElement("h2");
  heading.textContent = "Our Menu";

  const table = document.createElement("table");
  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");
  const headers = ["Item", "Description", "Price"];
  const menuItems = [
    {
      name: "Item",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas rutrum quis felis eu tempor.",
      price: "£12.99",
    },
    {
      name: "Item",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas rutrum quis felis eu tempor.",
      price: "£11.99",
    },
    {
      name: "Item",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas rutrum quis felis eu tempor.",
      price: "£8.99",
    },
    {
      name: "Item",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas rutrum quis felis eu tempor.",
      price: "£15.49",
    },
    {
      name: "Item",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas rutrum quis felis eu tempor.",
      price: "£7.99",
    },
    {
      name: "Item",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Maecenas rutrum quis felis eu tempor.",
      price: "£2.99",
    },
  ];

  headers.forEach((title) => {
    const th = document.createElement("th");
    th.textContent = title;
    headRow.appendChild(th);
  });

  thead.appendChild(headRow);
  table.appendChild(thead);

  const tbody = document.createElement("tbody");

  menuItems.forEach((item) => {
    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = item.name;

    const descriptionCell = document.createElement("td");
    descriptionCell.textContent = item.description;

    const priceCell = document.createElement("td");
    priceCell.textContent = item.price;

    row.appendChild(nameCell);
    row.appendChild(descriptionCell);
    row.appendChild(priceCell);

    tbody.appendChild(row);
  });

  table.appendChild(tbody);

  menuSection.appendChild(heading);
  menuSection.appendChild(table);
  content.appendChild(menuSection);
}
