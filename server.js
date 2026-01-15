require("dotenv").config();
const express = require("express");
const { MongoClient } = require("mongodb"); // Import MongoClient from mongodb package

const app = express();
const PORT = process.env.PORT || 3002; // Use PORT from .env or default to 3001

const uri = process.env.MONGO_URI; // Use MONGO_URI from .env
const client = new MongoClient(uri); // Create a new MongoClient instance
// Go to http://localhost:3001/ to test the connection
// Check the console for connection status
// Go over all the lesson from the beginning to ensure everything is correct
app.get("/", async (req, res) => {
  try {
    await client.connect();
    await client.db("DewanTechUS").command({ ping: 1 }); // Ping the database to confirm a successful connection
    console.log(
      "Pinged deployment DewanTechUS(Admin) successfully connected to MongoDB!"
    ); // Log success message
    res.json({ message: "Successfully connected to the database!" }); // Respond with success message
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    res.status(500).json({ message: "Failed to connect to the database." });
    console.log("Error details:", error);
  } finally {
    await client.close(); // Close the MongoDB client connection
    console.log("MongoDB connection closed.");
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
// this is a great lab to learn mongodb connection with express //
