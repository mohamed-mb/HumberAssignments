// Task 1: write an async function loadUsers() that fetches API_URL,
//         turns the response into JSON, and logs it (try console.table)
// Task 2: write renderUsers(users) that adds one <li class="user-card"> per user,
//         showing their name, email and company name (user.company.name)
// Task 3: show "Loading users…" in #status (with the "loading" class) while you wait,
//         and clear it when the data arrives
// Task 4: wrap it in try/catch. If anything fails, show a friendly message
//         in #status (with the "error" class). Test it by breaking API_URL.
// Task 5: fetch doesn't reject on a 404. Check response.ok and throw an Error if it's false.
//         Test it with "https://jsonplaceholder.typicode.com/nope"

// Don't forget to call loadUsers()!

//Answer:
const API_URL = "https://jsonplaceholder.typicode.com/users";

const statusEl = document.querySelector("#status");
const usersEl = document.querySelector("#users");

async function loadUsers() {
    try {
        showLoading(true);
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const users = await response.json();
        console.table(users);
        showLoading(false);
        renderUsers(users);
    } catch (error) {
        console.error("Error fetching users:", error);
        statusEl.textContent = "";
        statusEl.textContent = "Failed to load users.";
        statusEl.classList.remove("loading");
        statusEl.classList.add("error");
    }
}

function renderUsers(users) {
    usersEl.innerHTML = ""; // Clear previous users
    users.forEach(user => {
        const li = document.createElement("li");
        li.classList.add("user-card");
        li.innerHTML = `
            <h2>${user.name}</h2>
            <p>Email: ${user.email}</p>
            <p>Company: ${user.company.name}</p>
        `;
        usersEl.appendChild(li);
    });
}

function showLoading(isLoading) {
    if (isLoading) {
        statusEl.textContent = "Loading users…";
        statusEl.classList.remove("error");
        statusEl.classList.add("loading");

    } else {
        statusEl.textContent = "";
        statusEl.classList.remove("loading");
        statusEl.classList.remove("error");
    }
}
loadUsers();