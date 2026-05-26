import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import jwt from "jsonwebtoken";

const app = express();
const PORT = 3000;
const JWT_SECRET = process.env.JWT_SECRET || "she-can-foundation-super-secret-key";

app.use(express.json());

// Init SQLite DB
const db = new Database("database.sqlite");

db.exec(`
  CREATE TABLE IF NOT EXISTS submissions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    message TEXT NOT NULL,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

// Custom Auth Middleware
const authenticateAdmin = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    (req as any).user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ error: "Invalid token" });
  }
};

// API: Submit Form
app.post("/api/submit", (req, res) => {
  try {
    const { name, email, message } = req.body;
    
    if (!name || !email || !message) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const stmt = db.prepare("INSERT INTO submissions (name, email, message) VALUES (?, ?, ?)");
    stmt.run(name, email, message);

    res.status(201).json({ success: true, message: "Form Submitted Successfully" });
  } catch (error) {
    console.error("Submission error:", error);
    res.status(500).json({ error: "Failed to submit form" });
  }
});

// API: Admin Login
app.post("/api/auth/login", (req, res) => {
  const { username, password } = req.body;
  // Hardcoded simple admin for demonstration
  if (username === "admin" && password === "admin123") {
    const token = jwt.sign({ role: "admin" }, JWT_SECRET, { expiresIn: "24h" });
    res.json({ token });
  } else {
    res.status(401).json({ error: "Invalid credentials" });
  }
});

// API: Get Submissions (Protected)
app.get("/api/admin/submissions", authenticateAdmin, (req, res) => {
  try {
    const stmt = db.prepare("SELECT * FROM submissions ORDER BY createdAt DESC");
    const submissions = stmt.all();
    res.json({ submissions });
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch submissions" });
  }
});

app.delete("/api/admin/submissions/:id", authenticateAdmin, (req, res) => {
  try {
    const stmt = db.prepare("DELETE FROM submissions WHERE id = ?");
    stmt.run(req.params.id);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete submission" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
