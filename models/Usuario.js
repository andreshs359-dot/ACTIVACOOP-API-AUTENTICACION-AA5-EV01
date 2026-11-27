const mongoose = require('mongoose');

//Definir el esquema de usuario
const usuarioSchema = new mongoose.Schema({
    usuario:{
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    password:{
        type: String,
        required: true
    }
},
{
    timestamps: true // Agrega automáticamente campos createdAt y updatedAt
}
);

//Exportamos el modelo Usuario para utilizarlo en las rutas
module.exports = mongoose.model('Usuario', usuarioSchema);
