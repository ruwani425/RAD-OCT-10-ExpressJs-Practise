import express from "express";
import mongoose from "mongoose";
import userRoute from "./Routes/userRoutes";
import productRoute from "./Routes/productRoutes";

const app = express();

//Replace with your MongoDB connection string
const MONGO_URL = "";

// Middleware
app.use(express.json());

// Routes
app.use("/api/v1/user", userRoute);
app.use("/api/v1/product", productRoute);

app.get("/", (req, res) => {
  res.send("Hello express");
});

mongoose
  .connect(MONGO_URL)
  .then(() => {
    console.log("MongoDB Connected Successfully");
    app.listen(4000, () => {
      console.log("Express server is running on port 4000");
    });
  })
  .catch((err) => {
    console.error("MongoDB Connection Failed:", err.message);
  });
