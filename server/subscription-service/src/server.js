require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const helmet = require("helmet");
const subscriptionRoutes = require("./routes/subscription-routes");

const app = express();
const PORT = process.env.PORT || 5003;

const corsOptions = {
  origin: ['http://localhost:3000', 'http://localhost:3001', "https://matty-ai-canvas-2gx5.vercel.app"],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((error) => console.log("MongoDB Error", error));

// app.use(cors());
app.use(cors(corsOptions));
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/subscription", subscriptionRoutes);

async function startServer() {
  try {
    app.listen(PORT, () =>
      console.log(`SUBSCRIPTION Service running on port ${PORT}`)
    );
  } catch (error) {
    console.error("Failed to connected to server", error);
    process.exit(1);
  }
}

startServer();
