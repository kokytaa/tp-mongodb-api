# API Gestion Produits - Node.js / Express / MongoDB

## Description

Cette API permet de gérer les produits d'une base de données MongoDB. Elle est construite avec Node.js et Express, et inclut des fonctionnalités pour créer, lire, mettre à jour et supprimer des produits.

## Installation

1. Clonez ce dépôt :
   ```bash
   git clone <url-du-repo>
   ```
2. Accédez au dossier du projet :
   ```bash
   cd tp-mongodb-api
   ```
3. Installez les dépendances :
   ```bash
   npm install
   ```
4. Configurez votre base de données MongoDB dans le fichier `server.js` ou via une variable d'environnement.

## Utilisation

### Démarrer le serveur

1. Démarrez le serveur :
   ```bash
   npm run start
   ```
2. Accédez à l'API via `http://localhost:3000` (par défaut).

### Peupler la base de données

1. Utilisez le script de seed pour ajouter des produits :
   ```bash
   npm run seed
   ```

## Routes

### Produits

- **GET /api/products** : Récupère tous les produits (avec pagination).
  - Paramètres de requête :
    - `page` (optionnel) : Numéro de la page.
    - `limit` (optionnel) : Nombre de produits par page.
- **GET /api/products/:id** : Récupère un produit par son ID.
- **POST /api/products** : Ajoute un nouveau produit.
  - Corps de la requête :
    ```json
    {
      "name": "Nom du produit",
      "price": 100,
      "description": "Description du produit"
    }
    ```
- **PUT /api/products/:id** : Met à jour un produit existant.
  - Corps de la requête :
    ```json
    {
      "name": "Nouveau nom",
      "price": 150
    }
    ```
- **DELETE /api/products/:id** : Supprime un produit par son ID.

## Auteur

- **Nom** : [Votre Nom]
- **Email** : [Votre Email]
- **GitHub** : [Votre Profil GitHub]

## Licence

Ce projet est sous licence [MIT](https://opensource.org/licenses/MIT).
