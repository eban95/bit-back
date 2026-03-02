const express = require("express");
const ordenesRoutes = require("./routes/ordenes.routes");

const app = express();
app.use(express.json());

// Conectar rutas del CRUD
app.use("/api/ordenes", ordenesRoutes);

app.get("/", (req, res) => {
  res.send("Servidor bit-back funcionando 🚀");
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});