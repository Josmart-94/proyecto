const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');
const cors = require('cors');
const db = require('./database');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, 'public')));

// Guardar cálculo
app.post('/api/calculo', (req, res) => {
  const { masa, campo, distancia, fuerza } = req.body;
  const fecha = new Date().toISOString();
  db.run('INSERT INTO resultados (masa, campo, distancia, fuerza, fecha) VALUES (?, ?, ?, ?, ?)', [masa, campo, distancia, fuerza, fecha], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ id: this.lastID });
  });
});

// Obtener resultados
app.get('/api/resultados', (req, res) => {
  db.all('SELECT * FROM resultados ORDER BY fecha DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));
