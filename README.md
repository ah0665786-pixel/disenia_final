# Proyecto Diseñia - Servicios de Diseño Digital con IA

## Requisitos
- Node.js v22.21.0 o superior
- MySQL 8.0
- MySQL Workbench (opcional)


# Disenia Conexión – Sistema de Gestión y Pedidos

Disenia Conexión es una plataforma web desarrollada con **Node.js, Express y MySQL**, diseñada para gestionar usuarios, productos, pedidos, suscripciones y colaboradores.  
Cuenta con un panel administrativo completo, control de sesiones y roles de usuario, así como un módulo de pedidos que permite seleccionar múltiples productos por compra.

---
## Características principales

###  Autenticación y Roles
- Inicio de sesión con correo y contraseña.
- Contraseñas encriptadas con **bcrypt**.
- Manejo de sesión con **express-session**.
- Roles disponibles:
  - **Administrador**
  - **Colaborador**
  - **Cliente**

###  Dashboard Administrativo
Incluye estadísticas:
- Total de usuarios
- Total de productos
- Total de pedidos
- Total de suscripciones
- Total de colaboradores

Además, cuenta con un diseño limpio en EJS + Bootstrap.

###  Sistema de Productos
- CRUD completo (crear, editar, eliminar).
- Imágenes alojadas en `/public/images`.

###  Sistema de Pedidos
- Permite agregar múltiples productos a un pedido.
- Modelo tipo `pedido_detalle` para manejar N productos por compra.
- Visualización de pedidos y su contenido.

###  Gestión de Usuarios
- Crear nuevos usuarios desde el panel o mediante registro externo.
- Roles configurables.
- Seguridad mediante middleware de autenticación.

###  Suscripciones
- Registro y listado de suscriptores.


---

##  Tecnologías Utilizadas

- **Node.js**
- **Express**
- **MySQL**
- **bcryptjs**
- **express-session**
- **EJS**
- **Bootstrap 5**
- **Nodemon** (desarrollo)

---

##  Instalación y Configuración

###  Clonar el repositorio
```bash
git clone https://github.com/tuusuario/proyecto-disenia-conexion.git
cd proyecto-disenia-conexion

## 2. Instalación de dependencias
En la raíz del proyecto, ejecutar:
```bash
npm install


## Base de datos 
Configurar base de datos

Crear una BD en MySQL y ejecutar las tablas requeridas:

Tabla usuarios

Tabla productos

Tabla pedidos

Tabla pedido_detalle

Tabla suscripciones

Tabla colaboradores

Configurar los datos de conexión en config/db.js:

module.exports = pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'disenia_conexion'
});

Iniciar el servidor
npm start


O en desarrollo:

npm run dev

```sql
-- Crear la base de datos (si no existe)
CREATE DATABASE IF NOT EXISTS disenia_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Crear usuario específico para la app
CREATE USER 'disenia_user'@'localhost' IDENTIFIED BY 'disenia123';

-- Otorgar permisos al usuario sobre la base de datos
GRANT ALL PRIVILEGES ON disenia_db.* TO 'disenia_user'@'localhost';
FLUSH PRIVILEGES;

-- Seleccionar la base de datos
USE disenia_db;

-- Ejecutar las tablas y datos iniciales
SOURCE db/disenia_db.sql;

Instalar los módulos de Node.js

Abrir la terminal en la carpeta raíz del proyecto (C:\disenia-conexion).

Ejecutar:

npm install

Ejecutar la aplicación
node app.js


El servidor correrá en http://localhost:3000.

Puedes probar que funciona abriendo esa URL en un navegador; deberías ver un mensaje de prueba de la ruta principal.

Nota

Asegúrate de que la carpeta db contiene tanto el script SQL (disenia_db.sql) como el diagrama (disenia_db.mwb).

Autor

Proyecto desarrollado por Angel Mauricio Hernandez Ruiz 