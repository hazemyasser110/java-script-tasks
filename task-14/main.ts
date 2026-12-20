
let username: string = "Hazem";
let age: number = 20;
let isStudent: boolean = true;

let numbers: number[] = [10, 20, 30];
let names: string[] = ["Hazem", "Ahmed", "Ali"];

let person: [string, number] = ["Hazem", 20];

enum Role {
    Admin,
    User,
    Guest
}

let userRole: Role = Role.User;

let randomValue: any = "Hello";
randomValue = 100;

let unknownValue: unknown = "TypeScript";

if (typeof unknownValue === "string") {
    console.log(unknownValue.toUpperCase());
}

let student: { name: string; age: number } = {
    name: "Hazem",
    age: 20
};

let id: number | string = 101;
id = "ABC101";

let status: "success" | "error" = "success";

function sayHello(): void {
    console.log("Hello Hazem");
}

function throwError(message: string): never {
    throw new Error(message);
}

type Product = {
    title: string;
    price: number;
};

interface Teacher {
    name: string;
    subject: string;
}

function addNumbers(a: number, b: number): number {
    return a + b;
}

function greet(name: string): string {
    return `Hello ${name}`;
}

function getFirst<T>(items: T[]): T | undefined {
    return items[0];
}

let firstNumber = getFirst<number>([10, 20, 30]);
let firstName = getFirst<string>(["Hazem", "Ahmed"]);

interface User {
    id: number;
    name: string;
    username: string;
    email: string;
    address: {
        city: string;
    };
    company: {
        name: string;
    };
}

function fetchUsers(): Promise<User[]> {
    return fetch("https://jsonplaceholder.typicode.com/users")
        .then(response => {
            if (!response.ok) {
                throw new Error("Failed to fetch users");
            }

            return response.json() as Promise<User[]>;
        });
}

async function loadUsers(): Promise<void> {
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

    } catch (error) {
        console.error("API Error:", error);
        container.textContent = "Failed to load users";
    }
}

loadUsers();
