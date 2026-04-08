const dns = require('dns'); 
dns.setServers(['8.8.8.8', '8.8.4.4']); 

require('dotenv').config(); 

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.get("/", (req, res) => {
    res.send("API funcionando ");
});

app.use("/productos", require("./routes/productos"));

// Conexión 
mongoose.connect(process.env.MONGO_URI) 
    .then(() => console.log("MongoDB conectado con éxito"))
    .catch(err => {
        console.log("Error Mongo Detallado:", err.message);
    });

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
});