const express = require("express");
const { MongoClient } = require("mongodb");
require("dotenv").config();

const productsRoutes = require("./routes/products");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const uri = process.env.MONGO_URI;

let db;

// Connexion MongoDB
MongoClient.connect(uri)
  .then((client) => {
    console.log("✅ MongoDB connecté");
    db = client.db(); // récupère la base depuis l’URI

     app.locals.db = db; // partage de la DB
     // Routes
    app.use("/api/products", productsRoutes);

    app.listen(PORT, () => {
      console.log(`🚀 Serveur lancé sur le port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Erreur de connexion MongoDB :", err);
  });

/* Route test
app.get("/", (req, res) => {
  res.send("API Produits fonctionne");
});*/
