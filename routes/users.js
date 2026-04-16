const express = require("express");
const router = express.Router();
const fs = require("fs");

const FILE = "./data/users.json";

function loadUsers() {
    try {
        return JSON.parse(fs.readFileSync(FILE));
    } catch {
        return [];
    }
}

function saveUsers(users) {
    fs.writeFileSync(FILE, JSON.stringify(users, null, 2));
}

router.get("/", (req, res) => {
    res.json(loadUsers());
});

router.post("/add", (req, res) => {
    const users = loadUsers();

    users.push({
        name: req.body.name,
        age: req.body.age,
        email: req.body.email,
        phone: req.body.phone,
        city: req.body.city,
        job: req.body.job,
        createdAt: new Date().toISOString()
    });

    saveUsers(users);
    res.redirect("/");
});

router.post("/edit", (req, res) => {
    const users = loadUsers();
    const index = parseInt(req.body.index);
    if (index >= 0 && index < users.length) {
        users[index] = { 
            name: req.body.name, 
            age: req.body.age, 
            email: req.body.email, 
            phone: req.body.phone, 
            city: req.body.city, 
            job: req.body.job,
            createdAt: users[index].createdAt // Preserve the original creation date
        };
        saveUsers(users);
    }
    res.redirect("/");
});

router.post("/delete", (req, res) => {
    const users = loadUsers();
    const index = parseInt(req.body.index);
    if (index >= 0 && index < users.length) {
        users.splice(index, 1);
        saveUsers(users);
    }
    res.redirect("/");
});
document.getElementById("searchInput").addEventListener("input", function () {
    const value = this.value.toLowerCase();

    fetch("/users")
    .then(res => res.json())
    .then(data => {
        const filtered = data.filter(user =>
            user.name.toLowerCase().includes(value)
        );

        renderTable(filtered);
    });
});

function renderTable(data) {
    const tbody = document.querySelector("#userTable tbody");
    tbody.innerHTML = "";

    data.forEach((user, index) => {
        const tr = document.createElement("tr");

        const createdAt = user.createdAt 
            ? new Date(user.createdAt).toLocaleDateString('pt-BR') 
            : 'N/A';

        tr.innerHTML = `
            <td>${user.name}</td>
            <td>${user.age}</td>
            <td>${user.email}</td>
            <td>${user.phone}</td>
            <td>${user.city}</td>
            <td>${user.job}</td>
            <td>${createdAt}</td>
        `;

        tbody.appendChild(tr);
    });
}
module.exports = router;