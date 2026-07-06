require('dotenv').config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const userRoute   = require("./src/routes/userRoute");
const clientRoute = require("./src/routes/Clientroute"); // capital C matches filename

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/users",   userRoute);
app.use("/api/clients", clientRoute);
app.get("/",(req,res)=>{
  res.json({SuccessMessage:"Server is running"})
})

const PORT = process.env.PORT || 4000;

app.get("/",(req,res)=>{
  res.json({SuccessMessage:"Server is running"})
})
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✓ Mongo Connected");
    app.listen(PORT, () => console.log(`✓ Server running at http://localhost:${PORT}`));
  })
  .catch(err => console.log("✗ Mongo error:", err));
