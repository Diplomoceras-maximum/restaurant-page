export default function loadMenu() {
  // Get content container ID
  const content = document.querySelector("#content");

  // Create section for menu tab
  const menuSection = document.createElement("div");
  menuSection.classList.add("menu");

  // Create heading for menu tab
  const heading = document.createElement("h2");
  heading.textContent = "Our Menu";

  // Create necessary table elements for the menu list
  const table = document.createElement("table");
  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");

  // variables storing the table headings and menu items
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

  // Loop that creates th elements for each title in headers array
  headers.forEach((title) => {
    const th = document.createElement("th");
    th.textContent = title;
    headRow.appendChild(th);
  });

  // Append heading row to the thead, then append thead to the table
  thead.appendChild(headRow);
  table.appendChild(thead);

  // Create tbody element for the table
  const tbody = document.createElement("tbody");

  // Loop that creates a row for each object in the menuItems array, and gives each value a td (cell)
  menuItems.forEach((item) => {
    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.textContent = item.name;

    const descriptionCell = document.createElement("td");
    descriptionCell.textContent = item.description;

    const priceCell = document.createElement("td");
    priceCell.textContent = item.price;

    // Append all cells to the row
    row.appendChild(nameCell);
    row.appendChild(descriptionCell);
    row.appendChild(priceCell);

    // Append the row the body of the table
    tbody.appendChild(row);
  });

  // Append the table body to the table
  table.appendChild(tbody);

  // Append the heading and table to the menu section
  menuSection.appendChild(heading);
  menuSection.appendChild(table);

  // Append the menu section to the content container
  content.appendChild(menuSection);
}
