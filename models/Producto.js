const mongoose = require("mongoose");

const productoSchema = new mongoose.Schema({
    nombre: { type: String, required: [true, "El nombre es obligatorio"] },
    descripcion: { type: String, required: [true, "La descripción es obligatoria"] },
    precio: { type: Number, required: [true, "El precio es obligatorio"], min: 0 },
    stock: { type: Number, required: [true, "El stock es obligatorio"], min: 0 },
    categoria: {
        type: String,
        required: [true, "La categoría es obligatoria"],
        enum: ["Electrónica", "Ropa", "Alimentos"] 
    }
}, { timestamps: true }); 

module.exports = mongoose.model("Producto", productoSchema);