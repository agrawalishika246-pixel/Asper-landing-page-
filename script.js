// Events Data
const events = [
  {
    id: 1,
    title: "Hackathon 2026",
    date: "March 10, 2026",
    description: "A 24-hour coding marathon to build innovative solutions."
  },
  {
    id: 2,
    title: "AI & ML Workshop",
    date: "April 15, 2026",
    description: "Hands-on session on Artificial Intelligence and Machine Learning."
  },
  {
    id: 3,
    title: "Startup Pitch Night",
    date: "May 29, 2026",
    description: "Pitch your startup ideas to mentors and investors."
  }
];

// Team Data
const team = [
  { name: "ABC", role: "President" },
  { name: "123", role: "Tech Lead" },
  { name: "XYZ", role: "Design Lead" }
];

// Render Events
const eventContainer = document.getElementById("eventContainer");

events.forEach(event => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <h3>${event.title}</h3>
    <small>${event.date}</small>
    <p>${event.description}</p>
  `;
  eventContainer.appendChild(card);
});

// Render Team
const teamContainer = document.getElementById("teamContainer");

team.forEach(member => {
  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <div class="avatar"></div>
    <h3>${member.name}</h3>
    <p>${member.role}</p>
  `;
  teamContainer.appendChild(card);
});

// Mobile Menu
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Dark Mode
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});
