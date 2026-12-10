const API_URL = "https://jsonplaceholder.typicode.com/users";

const statusEl = document.querySelector("#status");
const usersEl = document.querySelector("#users");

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