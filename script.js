const app = document.getElementById("app");

// ========== NAVBAR ==========
const navbar = document.createElement("nav");
navbar.innerHTML = `
  <a href="#portfolio">Portfolio</a>
  <a href="#about">About</a>
  <a href="#contact">Contact</a>
`;
app.appendChild(navbar);

// ========== HEADER ==========
const header = document.createElement("header");
header.innerHTML = `
  <h1>Pari Photography</h1>
  <p>Capturing your memories 📸</p>
`;
app.appendChild(header);

// ========== PORTFOLIO ==========
const portfolioSection = document.createElement("section");
portfolioSection.id = "portfolio";
portfolioSection.innerHTML = `<h2>Portfolio</h2>`;
app.appendChild(portfolioSection);

const gallery = document.createElement("div");
gallery.className = "gallery";
portfolioSection.appendChild(gallery);

// List of images
const imageList = [
  "12x18.jpg",
  "img2.jpg",
  "img3.jpg",
  "img4.jpg"
];

imageList.forEach(name => {
  const img = document.createElement("img");
  img.src = `images/${name}`;
  img.alt = name;
  gallery.appendChild(img);

  img.addEventListener("click", () => openLightbox(img.src));
});

// ========== LIGHTBOX ==========
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const closeBtn = document.getElementById("closeBtn");

function openLightbox(src) {
  lightboxImg.src = src;
  lightbox.classList.remove("hidden");
}

closeBtn.addEventListener("click", () => {
  lightbox.classList.add("hidden");
});

// ========== ABOUT SECTION ==========
const aboutSection = document.createElement("section");
aboutSection.id = "about";
aboutSection.innerHTML = `
  <h2>About Me</h2>
  <p>Hi! I'm a passionate photographer based in Rajasthan.</p>
`;
app.appendChild(aboutSection);

// ========== CONTACT SECTION ==========
const contactSection = document.createElement("section");
contactSection.id = "contact";
contactSection.innerHTML = `
  <h2>Contact</h2>
`;
app.appendChild(contactSection);

const form = document.createElement("form");
form.id = "contactForm";
form.innerHTML = `
  <input type="text" placeholder="Your Name" required>
  <input type="email" placeholder="Your Email" required>
  <textarea placeholder="Your Message" rows="4" required></textarea>
  <button type="submit">Send</button>
`;
contactSection.appendChild(form);

// Simple alert on form submit
form.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thank you! Message sent.");
  form.reset();
});

// ========== FOOTER ==========
const footer = document.createElement("footer");
footer.innerHTML = `<p>© 2025 Pari Photography</p>`;
app.appendChild(footer);
