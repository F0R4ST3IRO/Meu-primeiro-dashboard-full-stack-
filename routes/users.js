const express = require("express");
const router = express.Router();
const fs = require("fs");

const FILE = "./data/users.json";

function normalizeUsers(users) {
    let changed = false;
    const normalized = users.map(user => {
        const copy = {
            ...user,
            id: user.id || `${Date.now()}-${Math.random().toString(36).slice(2)}`,
            deleted: user.deleted === undefined ? false : user.deleted,
        };

        if (!user.id || user.deleted === undefined) {
            changed = true;
        }

        return copy;
    });

    if (changed) {
        saveUsers(normalized);
    }

    return normalized;
}

function loadUsers() {
    try {
        const raw = JSON.parse(fs.readFileSync(FILE));
        return normalizeUsers(Array.isArray(raw) ? raw : []);
    } catch {
        return [];
    }
}

function saveUsers(users) {
    fs.writeFileSync(FILE, JSON.stringify(users, null, 2));
}

router.get("/", (req, res) => {
    const users = loadUsers();
    res.json(users.filter(user => !user.deleted));
});

router.get("/all", (req, res) => {
    res.json(loadUsers());
});

router.post("/add", (req, res) => {
    const users = loadUsers();

    users.push({
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        name: req.body.name,
        age: req.body.age,
        email: req.body.email,
        phone: req.body.phone,
        city: req.body.city,
        job: req.body.job,
        createdAt: new Date().toISOString(),
        deleted: false,
        deletedAt: null,
        deleteReason: null,
    });

    saveUsers(users);
    res.redirect("/");
});

router.post("/edit", (req, res) => {
    const users = loadUsers();
    const id = req.body.id;
    const index = users.findIndex(user => user.id === id);

    if (index >= 0) {
        users[index] = {
            ...users[index],
            name: req.body.name,
            age: req.body.age,
            email: req.body.email,
            phone: req.body.phone,
            city: req.body.city,
            job: req.body.job,
        };
        saveUsers(users);
    }
    res.redirect("/");
});

router.post("/delete", (req, res) => {
    const users = loadUsers();
    const id = req.body.id;
    const index = users.findIndex(user => user.id === id);
    if (index >= 0) {
        users[index] = {
            ...users[index],
            deleted: true,
            deletedAt: new Date().toISOString(),
            deleteReason: req.body.reason || "Não informado",
        };
        saveUsers(users);
    }
    res.redirect("/");
});

module.exports = router;