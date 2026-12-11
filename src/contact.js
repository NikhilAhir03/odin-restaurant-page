export default function loadContact() {
  const content = document.querySelector("#content");

  const page = document.createElement("div");
  page.classList.add("page", "contact");

  const heading = document.createElement("h1");
  heading.textContent = "Contact";

  const card = document.createElement("section");
  card.classList.add("card");

  const details = [
    ["Address", "42 Spice Lane, Food Town"],
    ["Phone", "(555) 012-3456"],
    ["Email", "hello@saffrontable.example"],
  ];

  details.forEach(([label, value]) => {
    const row = document.createElement("p");
    row.classList.add("contact-row");

    const strong = document.createElement("strong");
    strong.textContent = `${label}: `;

    row.append(strong, value);
    card.appendChild(row);
  });

  const note = document.createElement("p");
  note.classList.add("note");
  note.textContent = "Table bookings are welcome for groups of 6 or more. Just give us a call!";

  card.appendChild(note);
  page.append(heading, card);
  content.appendChild(page);
}
