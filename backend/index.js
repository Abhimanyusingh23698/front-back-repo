import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

const app = express();

app.use(cors());
app.use(express.json());

// API route
app.get("/api/hello", (req, res) => {
    res.json({ message: "Hello from backend 🚀" });
});

// __dirname fix for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Serve Vite frontend
app.use(express.static(path.join(__dirname, "../frontend-app/dist")));

// Catch-all for React Router (Express v5 safe)
app.use((req, res) => {
    res.sendFile(
        path.join(__dirname, "../frontend-app/dist/index.html")
    );
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
