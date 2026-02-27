import { db } from "./firebase.js";
import { collection, getDocs, query, orderBy } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// DOM ELEMENTS
const projectsContainer = document.getElementById("projects-container");
const contactForm = document.getElementById("contact-form");

// ================================
// FETCH PROJECTS FROM FIRESTORE
// ================================

async function fetchProjects() {
  // Show spinner
  projectsContainer.innerHTML = `<div class="spinner"></div>`;

  try {
    const projectsCol = collection(db, "projects");
    const q = query(projectsCol, orderBy("createdAt", "desc"));
    const snapshot = await getDocs(q);

    const projects = [];
    snapshot.forEach(doc => {
      projects.push({ id: doc.id, ...doc.data() });
    });

    renderProjects(projects);

  } catch (error) {
    projectsContainer.innerHTML = `<p class="text-center">Failed to load projects.</p>`;
    console.error("Error fetching projects:", error);
  }
}

// ================================
// RENDER PROJECT CARDS
// ================================

function renderProjects(projects) {
  if (projects.length === 0) {
    projectsContainer.innerHTML = `<p class="empty-state text-center">No projects found yet.</p>`;
    return;
  }

  projectsContainer.innerHTML = ""; // Clear spinner

  projects.forEach(project => {
    const card = document.createElement("div");
    card.classList.add("project-card");

    card.innerHTML = `
      ${project.imageUrl ? `<img src="${project.imageUrl}" alt="${project.title}">` : ""}
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      ${project.link ? `<a href="${project.link}" target="_blank" class="primary-btn">View Project</a>` : ""}
    `;

    projectsContainer.appendChild(card);
  });
}

// ================================
// CONTACT FORM (OPTIONAL)
// ================================

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thanks! Contact form submission feature coming soon.");
    contactForm.reset();
  });
}

// ================================
// INITIALIZE
// ================================

fetchProjects();
