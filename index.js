require('dotenv').config();
const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/validar-trabajador', async (req, res) => {
  const { dni, codigo_trabajador } = req.body;

  if (!dni || !codigo_trabajador) {
    return res.status(400).json({ error: 'Datos incompletos' });
  }

  try {
    /*const [rows] = await db.execute(
     `SELECT id, nombre, cargo, estado 
       FROM trabajadores 
       WHERE dni = ? AND codigo = ?`,
      [dni, codigo_trabajador]
    );*/

    const rows = db.filter(
    t => t.dni === dni && t.codigo === codigo_trabajador
    );

    if (rows.length === 0) {
      return res.status(404).json({ valido: false });
    }

    return res.json({
      valido: true,
      trabajador: rows[0]
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
});

app.listen(/*process.env.PORT || */3000, () => {
  console.log(`Microservicio activo en puerto ${process.env.PORT}`);
});
