const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// database connection
connectDB();

// routes
const projectRoutes = require("./routes/projectRoutes");
app.use("/api/projects", projectRoutes);

const donationRoutes = require("./routes/donationRoutes");
app.use("/api/donations", donationRoutes);

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});