/*const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

module.exports = pool;
*/

const trabajadoresDB = [
  {
    id: 1,
    nombre: "Juan Perez",
    cargo: "Operario",
    estado: "Activo",
    dni: "77316340",
    codigo: "1234"
  },
  {
    id: 2,
    nombre: "Ana Torres",
    cargo: "Supervisor",
    estado: "Activo",
    dni: "11111111",
    codigo: "9999"
  }
];

module.exports = trabajadoresDB;