// Rutas de autenticación

const express = require('express');// Importamos el modulo express
const bcrypt = require('bcryptjs');// Importamos el modelo de usuario
const Usuario = require('../models/Usuario');

const router = express.Router();// Creamos un enrutador de express

 /*
 *RUTA DE REGISTRO
 *Permite crear un nuevo usuario en la base de datos.
 */

 router.post('/registro', async(req, res)=>{
    try {
        const {usuario, password} = req.body;// Obtenemos el usuario y la contraseña del cuerpo de la solicitud

        // validamos que se haya enviado los datos necesarios
        if(!usuario|| !password){
            return res.status(400).json({
                mensaje: 'Usuario y contraseña son obligatorios'
            });
        }

        // verificamos si el usuario ya existe
        const usuarioExistente = await Usuario.findOne({ usuario});

        if(usuarioExistente) {
            return res.status(409).json({
                mensaje: 'El usuario ya existe'
            });
        }

        // Encriptamos la contraseña
        const passwordEncriptada = await bcrypt.hash(password, 10);

        //Creamos el nuevo usuario
        const nuevoUsuario = new Usuario({
            usuario,
            password: passwordEncriptada
        });

        // Guardamos el usuario en MongoDB
        await nuevoUsuario.save();

        return res.status(201).json({
            mensaje: 'Usuario registrado correctamente'
        });
    }catch (error) {
        return res.status(500).json({
            mensaje: 'Error interno del servidor'
        });
    }
    });

   /*
  *RUTA DE INICIO DE SESION
  *Comprueba que el usuario y la contraseña sean correctos y permite incio de sesion.
  */
    router.post('/login', async(req,res)=> { 
    try{
        const { usuario,password} = req.body;
        if(!usuario || !password){
            return res.status(400).json({
                mensaje: 'Usuario y contraseña son obligatorios'
            });
    }
    // Buscamos el usurio en la base de datos 
    const usuarioEncontrado = await Usuario.findOne({ usuario });

    // Si el usuario no existe, la autenticacion falla
    if (!usuarioEncontrado) {
        return res.status(401).json({
            mensaje: ' Error en la autenticacion'
        });
    }

    // Comparamos la contraseña recibida con la almacenada
    const passwordCorrecta = await bcrypt.compare(
            password,
            usuarioEncontrado.password
        );

        // Si la contraseña no coincide, la autenticación falla
    if (!passwordCorrecta) {
        return res.status(401).json({
                mensaje: 'Error en la autenticación'
            });
        }

        // Si las credenciales son correctas, informamos al usuario
        return res.status(200).json({
            mensaje: 'Autenticación satisfactoria'
        });
    } catch (error) {
        // Capturamos errores inesperados
        return res.status(500).json({
            mensaje: 'Error interno del servidor'
        });
    }
});

module.exports = router; // Exportamos el enrutador para usarlo en app.js
