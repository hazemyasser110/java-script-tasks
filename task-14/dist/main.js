let username = "Hazem";
let age = 20;
let isStudent = true;
let numbers = [10, 20, 30];
let names = ["Hazem", "Ahmed", "Ali"];
let person = ["Hazem", 20];
var Role;
(function (Role) {
    Role[Role["Admin"] = 0] = "Admin";
    Role[Role["User"] = 1] = "User";
    Role[Role["Guest"] = 2] = "Guest";
})(Role || (Role = {}));
let userRole = Role.User;
let randomValue = "Hello";
randomValue = 100;
let unknownValue = "TypeScript";
if (typeof unknownValue === "string") {
    console.log(unknownValue.toUpperCase());
}
let student = {
    name: "Hazem",
    age: 20
};
let id = 101;
id = "ABC101";
let status = "success";
function sayHello() {
    console.log("Hello Hazem");
}
function throwError(message) {
    throw new Error(message);
}
function addNumbers(a, b) {
    return a + b;
}
function greet(name) {
    return `Hello ${name}`;
}
function getFirst(items) {
    return items[0];
}
let firstNumber = getFirst([10, 20, 30]);
let firstName = getFirst(["Hazem", "Ahmed"]);
function fetchUsers() {
    return fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => {
        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }
        return response.json();
    });
}
async function loadUsers() {
    const container = document.getElementById("usersContainer");
    if (!container) {
        console.error("Users container not found");
        return;
    }
    container.textContent = "Loading users...";
    try {
        const users = await fetchUsers();
        container.innerHTML = "";
        users.forEach(user => {
            const card = document.createElement("div");
            const name = document.createElement("h2");
            name.textContent = user.name;
            const username = document.createElement("p");
            username.textContent = `Username: ${user.username}`;
            const email = document.createElement("p");
            email.textContent = `Email: ${user.email}`;
            const city = document.createElement("p");
            city.textContent = `City: ${user.address.city}`;
            const company = document.createElement("p");
            company.textContent = `Company: ${user.company.name}`;
            card.append(name, username, email, city, company);
            container.appendChild(card);
        });
        console.log("Users loaded successfully");
    }
    catch (error) {
        console.error("API Error:", error);
        container.textContent = "Failed to load users";
    }
}
loadUsers();
export {};
