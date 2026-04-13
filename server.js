require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./db");
const routes = require("./routes");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

app.use("/api", routes);

app.use(express.static("../frontend"));

app.listen(process.env.PORT, () =>
    console.log("Server running on port", process.env.PORT)
);