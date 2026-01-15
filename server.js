require("dotenv").config();
const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
const PORT = process.env.PORT || 3001;

const uri = process.env.MONGO_URI;
const client = new MongoClient(uri);

app.get("/", async (req, res) => {
  try {
    await client.connect();
    await client.db("admin").command({ ping: 1 });

    res.json({ message: "Successfully connected to the database!" });
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    res.status(500).json({ message: "Failed to connect to the database." });
  } finally {

    await client.close();
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
