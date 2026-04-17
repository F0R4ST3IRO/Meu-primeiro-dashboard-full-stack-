const express = require("express");
const session = require("express-session");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Configuração de sessão
app.use(session({
    secret: 'sistema-gestao-usuarios-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: { secure: false } // Em produção, deve ser true com HTTPS
}));

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

const userRoutes = require("./routes/users");

// Middleware de autenticação
function requireAuth(req, res, next) {
    if (req.session.loggedIn) {
        return next();
    }
    res.redirect('/login');
}

// Rotas públicas
app.get('/login', (req, res) => {
    if (req.session.loggedIn) {
        return res.redirect('/');
    }
    res.sendFile(path.join(__dirname, "views", "login.html"));
});

app.post('/login', (req, res) => {
    const { username, password } = req.body;

    // Credenciais simples (em produção, usar banco de dados)
    if (username === 'gestor' && password === 'gestor123') {
        req.session.loggedIn = true;
        req.session.username = username;
        res.redirect('/');
    } else {
        res.send(`
            <!DOCTYPE html>
            <html lang="pt-BR" data-bs-theme="dark">
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>Login - Sistema de Gerenciamento</title>
                <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
                <link rel="stylesheet" href="/style.css">
            </head>
            <body class="d-flex align-items-center justify-content-center min-vh-100">
                <div class="container">
                    <div class="row justify-content-center">
                        <div class="col-md-6 col-lg-4">
                            <div class="card shadow">
                                <div class="card-header text-center">
                                    <h4 class="mb-0">Sistema de Gerenciamento</h4>
                                    <small class="text-muted">Acesso restrito</small>
                                </div>
                                <div class="card-body">
                                    <div class="alert alert-danger" role="alert">
                                        Usuário ou senha incorretos!
                                    </div>
                                    <form method="POST" action="/login">
                                        <div class="mb-3">
                                            <label for="username" class="form-label">Usuário</label>
                                            <input type="text" class="form-control" id="username" name="username" value="${username}" required>
                                        </div>
                                        <div class="mb-3">
                                            <label for="password" class="form-label">Senha</label>
                                            <input type="password" class="form-control" id="password" name="password" required>
                                        </div>
                                        <button type="submit" class="btn btn-primary w-100">Entrar</button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
            </body>
            </html>
        `);
    }
});

app.post('/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            console.error('Erro ao fazer logout:', err);
        }
        res.redirect('/login');
    });
});

// Rotas protegidas
app.use("/users", requireAuth, userRoutes);

app.get("/", requireAuth, (req, res) => {
    res.sendFile(path.join(__dirname, "views", "index.html"));
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:3000`);
});