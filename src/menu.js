const menu = [
  {
    section: "Starters",
    items: [
      { name: "Samosa (2 pcs)", price: "$5", description: "Crispy pastry filled with spiced potato and peas." },
      { name: "Paneer Tikka", price: "$9", description: "Cubes of paneer marinated in yogurt and spices, grilled in the tandoor." },
      { name: "Onion Bhaji", price: "$6", description: "Onion fritters in a light chickpea flour batter." },
    ],
  },
  {
    section: "Mains",
    items: [
      { name: "Butter Chicken", price: "$16", description: "Tandoori chicken in a smooth tomato and butter sauce." },
      { name: "Chana Masala", price: "$13", description: "Chickpeas slow-cooked with onion, tomato and garam masala." },
      { name: "Lamb Biryani", price: "$18", description: "Fragrant basmati rice layered with tender lamb and saffron." },
      { name: "Palak Paneer", price: "$14", description: "Fresh spinach and paneer with garlic and ginger." },
    ],
  },
  {
    section: "Breads and Desserts",
    items: [
      { name: "Garlic Naan", price: "$4", description: "Soft tandoor bread brushed with garlic butter." },
      { name: "Gulab Jamun", price: "$6", description: "Warm milk dumplings in rose and cardamom syrup." },
      { name: "Mango Lassi", price: "$5", description: "A cool yogurt drink blended with ripe mango." },
    ],
  },
];

export default function loadMenu() {
  const content = document.querySelector("#content");

  const page = document.createElement("div");
  page.classList.add("page", "menu");

  const heading = document.createElement("h1");
  heading.textContent = "Menu";
  page.appendChild(heading);

  menu.forEach(({ section, items }) => {
    const card = document.createElement("section");
    card.classList.add("card");

    const sectionHeading = document.createElement("h2");
    sectionHeading.textContent = section;
    card.appendChild(sectionHeading);

    items.forEach(({ name, price, description }) => {
      const item = document.createElement("div");
      item.classList.add("menu-item");

      const top = document.createElement("div");
      top.classList.add("menu-item-top");

      const itemName = document.createElement("h3");
      itemName.textContent = name;

      const itemPrice = document.createElement("span");
      itemPrice.classList.add("price");
      itemPrice.textContent = price;

      const itemDescription = document.createElement("p");
      itemDescription.textContent = description;

      top.append(itemName, itemPrice);
      item.append(top, itemDescription);
      card.appendChild(item);
    });

    page.appendChild(card);
  });

  content.appendChild(page);
}
