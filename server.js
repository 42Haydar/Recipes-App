// Importing the tools we need: Express for the server, ViteExpress to connect to React, and Mongoose for MongoDB
import express from "express";
import ViteExpress from "vite-express";
import mongoose from "mongoose";

// Starting the Express app
const app = express();

// Connecting to our MongoDB cloud database
mongoose.connect("mongodb+srv://haydarosman22_db_user:ixCRvW14s2NZ58X5@clusterh.cwyrnqj.mongodb.net/?retryWrites=true&w=majority")
  .then(() => console.log("MongoDB Connected Successfully!"));

// This tells the database what a "Recipe" should look like (the blueprint)
const recipeSchema = new mongoose.Schema({
  id: Number,
  category: String,
  country: String,
  name: String,
  ingredients: String,
  steps: String
});

// Creating the model so we can search for recipes in the database
const Recipe = mongoose.model("Recipe", recipeSchema);

// This is the route React uses to get the recipes
app.get("/api/recipes", async (req, res) => {
  // Find all recipes in the database and send them back as JSON
  const recipes = await Recipe.find({});
  res.json(recipes);
});

// Starting the server on port 3000
const server = app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

// Connecting Vite our Express server
ViteExpress.bind(app, server);