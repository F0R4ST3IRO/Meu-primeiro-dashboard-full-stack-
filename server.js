const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

const userRoutes = require("./routes/users");

app.use("/users", userRoutes);

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "index.html"));
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:3000`);
});
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "views", "index.html"));
});