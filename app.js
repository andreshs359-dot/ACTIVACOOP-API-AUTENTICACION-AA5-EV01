const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const dns = require('node:dns');

// cargamos la variables de entorno
dotenv.config();
// Configuración DNS para resolver los servidores de MongoDB Atlas
dns.setServers(['8.8.8.8', '1.1.1.1']);

const app = express();

//definimos el puerto del servidor
const PORT = process.env.PORT || 10000;

// Middleware para recibir informacion en formato JSON
app.use(express.json());

const authRoutes = require('./routes/auth');

//rutas de autenticacion 
app.use('/api/auth', authRoutes);

//ruta principal para verificar que la API funciona
app.get('/', (req,res) => {
    res.json({
        mensaje: 'API de autenticacion funciona correctamente'
    });
});

// Conectamos a la base de datos MongoDB
mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
        console.log('Conexión a MongoDB exitosa');

        //Iniciamos el servidor
        app.listen(PORT,()=> {
            console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.error('Error al conectar con MongoDB:', error);
    });
