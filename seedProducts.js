const { MongoClient } = require("mongodb");
const axios = require("axios");
require("dotenv").config();

const uri = process.env.MONGO_URI;
const API_URL = "https://dummyjson.com/products";

async function seedProducts() {
  let client;

  try {
    // 1 Connexion à MongoDB
    client = new MongoClient(uri);
    await client.connect();
    console.log("✅ MongoDB connecté");

    const db = client.db(); // base depuis l’URI
    const collection = db.collection("products");

    // 2 Récupérer les produits depuis l’API
    const response = await axios.get(API_URL);
    const products = response.data.products;

    console.log(`📦 ${products.length} produits récupérés`);

    // 3 Supprimer la collection existante
    await collection.deleteMany({});
    console.log("🗑️ Collection products nettoyée");

    // 4 Insérer les nouveaux produits
    await collection.insertMany(products);
    console.log("✅ Produits insérés avec succès");

  } catch (error) {
    console.error("❌ Erreur pendant le seeding :", error);
  } finally {
    // 5 Déconnexion MongoDB
    if (client) {
      await client.close();
      console.log("🔌 MongoDB déconnecté");
    }
  }
}

// Exécution du script
seedProducts();
