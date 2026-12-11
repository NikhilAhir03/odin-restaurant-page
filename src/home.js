import logo from "./logo.svg";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1634588478809-22e8edbfc85a?w=1200&q=80";

export default function loadHome() {
  const content = document.querySelector("#content");

  const page = document.createElement("div");
  page.classList.add("page", "home");

  const logoImage = document.createElement("img");
  logoImage.src = logo;
  logoImage.alt = "";
  logoImage.classList.add("logo");

  const heading = document.createElement("h1");
  heading.textContent = "Saffron Table";

  const tagline = document.createElement("p");
  tagline.classList.add("tagline");
  tagline.textContent = "Home-style Indian cooking, made fresh every day.";

  const hero = document.createElement("img");
  hero.src = HERO_IMAGE;
  hero.alt = "A table full of Indian dishes";
  hero.classList.add("hero");

  const credit = document.createElement("p");
  credit.classList.add("credit");
  credit.innerHTML =
    'Photo by <a href="https://unsplash.com/@rebekahblocker">Rebekah Blocker</a> on <a href="https://unsplash.com/photos/Q9xFmjD2Wi0">Unsplash</a>';

  const about = document.createElement("section");
  about.classList.add("card");

  const aboutHeading = document.createElement("h2");
  aboutHeading.textContent = "Welcome";

  const aboutText = document.createElement("p");
  aboutText.textContent =
    "Saffron Table is a small family kitchen serving the dishes we grew up with: slow-cooked curries, " +
    "fresh tandoor breads and fragrant biryani. Everything is made from scratch with whole spices we roast ourselves.";

  const hoursHeading = document.createElement("h2");
  hoursHeading.textContent = "Opening hours";

  const hours = document.createElement("ul");
  hours.classList.add("hours");
  [
    ["Monday - Thursday", "12:00 - 22:00"],
    ["Friday - Saturday", "12:00 - 23:00"],
    ["Sunday", "12:00 - 21:00"],
  ].forEach(([days, time]) => {
    const item = document.createElement("li");
    const daysSpan = document.createElement("span");
    daysSpan.textContent = days;
    const timeSpan = document.createElement("span");
    timeSpan.textContent = time;
    item.append(daysSpan, timeSpan);
    hours.appendChild(item);
  });

  about.append(aboutHeading, aboutText, hoursHeading, hours);
  page.append(logoImage, heading, tagline, hero, credit, about);
  content.appendChild(page);
}
