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

module.exports = router;