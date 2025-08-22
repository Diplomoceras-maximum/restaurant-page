import { menuCategories } from "./menuData.js";

export default function loadMenu() {
  const content = document.querySelector("#content");

  const menuSection = document.createElement("div");
  menuSection.classList.add("menu");

  const heading = document.createElement("h2");
  heading.textContent = "Our Menu";
  menuSection.appendChild(heading);

  // Loop through each category
  for (const [categoryName, categoryData] of Object.entries(menuCategories)) {
    const categoryDiv = document.createElement("div");
    categoryDiv.classList.add("menu-category");

    // Category Title
    const title = document.createElement("h3");
    title.textContent = categoryName;
    categoryDiv.appendChild(title);

    // Category Description
    if (categoryData.description) {
      const subtitle = document.createElement("p");
      subtitle.classList.add("menu-subtitle");
      subtitle.textContent = categoryData.description;
      categoryDiv.appendChild(subtitle);
    }

    // Create table
    const table = document.createElement("table");
    const thead = document.createElement("thead");
    const headRow = document.createElement("tr");

    // Determine price headers
    const firstItem = categoryData.items[0];
    const priceKeys = firstItem.prices
      ? Object.keys(firstItem.prices)
      : ["Price"];

    // Add two empty <th> for ID and Name+Desc columns (no headers for those)
    const emptyTh1 = document.createElement("th");
    emptyTh1.textContent = ""; // for ID column
    headRow.appendChild(emptyTh1);

    const emptyTh2 = document.createElement("th");
    emptyTh2.textContent = ""; // for Name + Description column
    headRow.appendChild(emptyTh2);

    // Now add the price headers (7, 10, 12, etc)
    priceKeys.forEach((header) => {
      const th = document.createElement("th");
      th.textContent = header;
      headRow.appendChild(th);
    });

    thead.appendChild(headRow);
    table.appendChild(thead);

    const tbody = document.createElement("tbody");

    // Item rows
    categoryData.items.forEach((item) => {
      const row = document.createElement("tr");

      // ID
      const idCell = document.createElement("td");
      idCell.textContent = item.id;
      row.appendChild(idCell);

      // Name + Description in same cell
      const nameCell = document.createElement("td");
      nameCell.innerHTML = item.name;
      if (item.description) {
        const descSpan = document.createElement("span");
        descSpan.textContent = ` ${item.description}`;
        descSpan.classList.add("item-description");
        nameCell.appendChild(descSpan);
      }
      row.appendChild(nameCell);

      // Prices
      if (item.prices) {
        for (const size of priceKeys) {
          const priceCell = document.createElement("td");
          priceCell.textContent = item.prices[size] || "-";
          row.appendChild(priceCell);
        }
      } else {
        const priceCell = document.createElement("td");
        priceCell.colSpan = priceKeys.length;
        priceCell.textContent = item.price || "-";
        row.appendChild(priceCell);
      }

      tbody.appendChild(row);
    });

    table.appendChild(tbody);
    categoryDiv.appendChild(table);
    menuSection.appendChild(categoryDiv);
  }

  content.appendChild(menuSection);
}
