const express = require('express');
const app = express();

app.use(express.json()); 

app.post('/reporte', (req, res) => {
  const datos = req.body;
  res.json({ mensaje: "Reporte recibido", datos: datos });
});

app.listen(3000, () => {
  console.log('Servidor ejecutándose en puerto 3000');
});