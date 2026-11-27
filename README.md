# API REST de Autenticación

## Descripción

Servicio web desarrollado con Node.js, Express y MongoDB
para realizar el registro e inicio de sesión de usuarios.

## Tecnologías

- Node.js
- Express.js
- MongoDB
- Mongoose
- bcryptjs
- Postman
- Git
- GitHub

## Funcionalidades

### Registro

Permite registrar un nuevo usuario utilizando usuario y contraseña.

### Inicio de sesión

Permite validar las credenciales de un usuario registrado.

Si las credenciales son correctas:

```text
Autenticación satisfactoria

Si las credenciales son incorrectas:

Error en la autenticación
```
## Endpoints

Registro
POST /api/auth/registro

```text
Ejemplo:

{
    "usuario": "johnatan",
    "password": "123456"
}
```
```text
Login
POST /api/auth/login

Ejemplo:

{
    "usuario": "johnatan",
    "password": "123456"
}
Ejecución

Instalar dependencias:

npm install

Ejecutar en desarrollo:

npm run dev

Servidor:

http://localhost:10000
Pruebas

Las pruebas de los endpoints fueron realizadas utilizando Postman.

Autor:
Johnatan Sierra

```