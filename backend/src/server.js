import express from "express";
import noteRoutes from "./routes/noteRoute.js";
const app = express();
const PORT = process.env.PORT || 4000;

app.use(
  "/api/notes", noteRoutes
);

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
}); 


