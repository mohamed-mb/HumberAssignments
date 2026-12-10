//array of project objects - database
const projects = [
  {
    id: 1,
    title: "ABC Project",
    description: "A modern project that does ABC",
    date: "2026-06-01",
    url: "#project-1",
  },
  {
    id: 2,
    title: "XYZ Project",
    description: "A modern project that does XYZ",
    date: "2026-06-02",
    url: "#project-2",
  },
  {
    id: 3,
    title: "123 Project",
    description: "A modern project that does 123",
    date: "2026-06-03",
    url: "#project-3",
  },
  {
    id: 4,
    title: "My Project",
    description: "A modern website that does My Project",
    date: "2026-06-04",
    url: "#project-4",
  },
  {
    id: 5,
    title: "InfyMe Project",
    description: "A modern enterprise website that does employee management",
    date: "2026-06-05",
    url: "#project-5",
  },
];

/*Initializes the project variables*/

const container = document.getElementById("myProjectsContainer");
const searchInput = document.getElementById("searchInput");
let apiProjects = [];
/* Function to display projects */
function displayProjects(projectsToDisplay) {
  container.innerHTML = ""; // Clear previous results
  if (projectsToDisplay.length === 0) {
    container.innerHTML = `<p>No matching projects found.</p>`;
    return;
  }

  projectsToDisplay.forEach((project) => {
    const projectElement = document.createElement("div");
    projectElement.classList.add("my-project-cards");
    projectElement.innerHTML = `
            <div class="my-project-card-body">
        <h3 class="my-project-card-title">${project.projectName}</h3>
        <p class="my-project-card-description">${project.projectDescription}</p>
        <p class="my-project-card-date">Created: ${project.projectDate}</p>
      </div>
      <div class="my-project-card-footer">
        <a href="${project.url || "#"}" class="my-project-card-btn">View Project</a>
      </div>
        `;
    container.appendChild(projectElement);
  });
}

searchInput.addEventListener("input", (event) => {
  const query = event.target.value.trim().toLowerCase();
  const filtered = [];

  for (let i = 0; i < apiProjects.length; i++) {
    const proj = apiProjects[i];
    if (proj.projectName.toLowerCase().includes(query)) {
      filtered.push(proj);
    }
  }
  console.log("Filtered projects:", filtered); // Log the filtered projects
  displayProjects(filtered);
});

//function to fetch from API
const API_URL =
  "https://magnetikworks.github.io/project-data/data/projects.json";
const statusEl = document.querySelector("#status");

async function fetchProjects() {
  try {
    showLoading(true);
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    apiProjects = await response.json();
    console.table(apiProjects); // Log the fetched projects
    console.log(apiProjects); // Log the fetched projects
    showLoading(false);
    displayProjects(apiProjects);
  } catch (error) {
    showLoading(false);
    console.error("Error fetching projects:", error);
    statusEl.textContent = "";
    statusEl.textContent = "Failed to load projects.";
    statusEl.classList.remove("loading");
    statusEl.classList.add("error");
  }
}

function showLoading(isLoading) {
  if (isLoading) {
    statusEl.textContent = "Loading Projects…";
    statusEl.classList.remove("error");
    statusEl.classList.add("loading");
  } else {
    statusEl.textContent = "";
    statusEl.classList.remove("loading");
    statusEl.classList.remove("error");
  }
}

//startup code
fetchProjects();
//displayProjects(projects); // Display all projects initially
