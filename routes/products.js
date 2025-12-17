const express = require("express");
const router = express.Router();


/**
 * GET /api/products/stats
 * Requêtes d'agrégation avancées
 */
router.get("/stats", async (req, res) => {
  try {
    const db = req.app.locals.db;
    const collection = db.collection("products");

   
    // Exercice 6.1 : Stats par catégorie
    
    const statsByCategory = await collection.aggregate([
      {
        $group: {
          _id: "$category",
          totalProducts: { $sum: 1 },
          averagePrice: { $avg: "$price" },
          maxPrice: { $max: "$price" },
          minPrice: { $min: "$price" }
        }
      },
      {
        $sort: { averagePrice: -1 }
      },
      {
        $project: {
          _id: 0,
          categoryName: "$_id",
          totalProducts: 1,
          averagePrice: { $round: ["$averagePrice", 2] },
          maxPrice: 1,
          minPrice: 1
        }
      }
    ]).toArray();

    
    // Exercice 6.2 : Top 5 produits les mieux notés
   
    const topRatedProducts = await collection.aggregate([
      {
        $match: { price: { $gt: 500 } }
      },
      {
        $sort: { rating: -1 }
      },
      {
        $limit: 5 }
      ,
      {
        $project: {
          _id: 0,
          title: 1,
          price: 1,
          rating: 1
        }
      }
    ]).toArray();

    
    // Exercice 6.3 : Stock total et valeur totale par marque
    
    const stockByBrand = await collection.aggregate([
      {
        $group: {
          _id: "$brand",
          totalStock: { $sum: "$stock" },
          totalValue: {
            $sum: { $multiply: ["$price", "$stock"] }
          }
        }
      },
      {
        $project: {
          _id: 0,
          brand: "$_id",
          totalStock: 1,
          totalValue: { $round: ["$totalValue", 2] }
        }
      },
      {
        $sort: { totalValue: -1 }
      }
    ]).toArray();

    
    // Réponse finale
    
    res.json({
      statsByCategory,
      topRatedProducts,
      stockByBrand
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur (aggregation)" });
  }
});



/**
 * GET /api/products
 * Query params:
 * page, limit, category, search, sort
 */
router.get("/", async (req, res) => {
  try {
    const db = req.app.locals.db;
    const collection = db.collection("products");

    // 1 Extraction des paramètres de requête
    let {
      page = 1,
      limit = 10,
      category,
      search,
      sort
    } = req.query;

    page = parseInt(page);
    limit = parseInt(limit);

    // 2Construction du filtre MongoDB ($match)
    const match = {};

    // Filtrage par catégorie
    if (category) {
      match.category = category;
    }

    // Recherche par titre ou description
    if (search) {
      match.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } }
      ];
    }

    // 3 Gestion du tri
    let sortOption = {};

    if (sort) {
      if (sort.startsWith("-")) {
        sortOption[sort.substring(1)] = -1;
      } else {
        sortOption[sort] = 1;
      }
    }

    // 4Pagination
    const skip = (page - 1) * limit;

    // 5 Requête principale
    const products = await collection
      .find(match)
      .sort(sortOption)
      .skip(skip)
      .limit(limit)
      .toArray();

    // 6 Total des documents (pour pagination)
    const totalProducts = await collection.countDocuments(match);
    const totalPages = Math.ceil(totalProducts / limit);

    // 7 Réponse complète
    res.json({
      page,
      limit,
      totalProducts,
      totalPages,
      products
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
});





module.exports = router;
