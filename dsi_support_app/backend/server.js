const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const crypto = require('crypto');

const app = express();
app.use(cors());
app.use(express.json());

function hashPassword(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

// Initialize SQLite database
const dbPath = path.resolve(__dirname, '../../dsi_database.sqlite');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Error connecting to database:', err);
  } else {
    console.log('Connected to SQLite database.');
    initializeTables();
  }
});

function initializeTables() {
  db.serialize(() => {
    // We already create them in normalize_data.py, but this ensures they exist
    db.run(`CREATE TABLE IF NOT EXISTS Usuarios (
        id_empleado TEXT PRIMARY KEY,
        nombre_completo TEXT,
        telefono_celular TEXT,
        correo_electronico TEXT,
        area_puesto TEXT,
        delegacion_distrito TEXT
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS Equipos (
        serie TEXT PRIMARY KEY,
        mac_address TEXT,
        marca TEXT,
        modelo TEXT,
        activo TEXT,
        detalles_tecnicos TEXT
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS Tickets (
        id_ticket INTEGER PRIMARY KEY AUTOINCREMENT,
        fecha_registro TEXT,
        id_empleado TEXT,
        serie_equipo TEXT,
        solicitud_categoria TEXT,
        estado TEXT,
        descripcion_problema TEXT,
        notas_dsi TEXT,
        atendido_por TEXT,
        ticket_servicenow TEXT,
        FOREIGN KEY(id_empleado) REFERENCES Usuarios(id_empleado),
        FOREIGN KEY(serie_equipo) REFERENCES Equipos(serie)
    )`);

    db.run(`CREATE TABLE IF NOT EXISTS Tecnicos (
        usuario TEXT PRIMARY KEY,
        password_hash TEXT,
        nombre TEXT
    )`, () => {
      db.get("SELECT * FROM Tecnicos WHERE usuario = 'dsiadmin'", [], (err, row) => {
        if (!row) {
          const hash = hashPassword('DsiRegional2026');
          db.run("INSERT INTO Tecnicos (usuario, password_hash, nombre) VALUES ('dsiadmin', ?, 'Administrador DSI')", [hash]);
        }
      });
    });
  });
}

// Routes
app.get('/api/users/:id', (req, res) => {
  db.get('SELECT * FROM Usuarios WHERE id_empleado = ?', [req.params.id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(row || { message: "User not found" });
  });
});

app.post('/api/tickets', (req, res) => {
  const { id_empleado, nombre_completo, telefono_celular, correo_electronico, area_puesto, delegacion_distrito, solicitud_categoria } = req.body;
  
  // 1. Upsert User
  db.run(`INSERT OR REPLACE INTO Usuarios (id_empleado, nombre_completo, telefono_celular, correo_electronico, area_puesto, delegacion_distrito) 
          VALUES (?, ?, ?, ?, ?, ?)`, 
          [id_empleado, nombre_completo, telefono_celular, correo_electronico, area_puesto, delegacion_distrito], function(err) {
            
    if (err) return res.status(500).json({ error: err.message });
    
    // 2. Create Ticket
    const fecha = new Date().toISOString();
    db.run(`INSERT INTO Tickets (fecha_registro, id_empleado, solicitud_categoria, estado) VALUES (?, ?, ?, 'PENDIENTE')`,
      [fecha, id_empleado, solicitud_categoria], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Ticket created", id_ticket: this.lastID });
      });
  });
});

app.get('/api/tickets', (req, res) => {
  db.all(`SELECT t.*, u.nombre_completo, u.telefono_celular, u.correo_electronico, u.area_puesto, u.delegacion_distrito 
          FROM Tickets t 
          LEFT JOIN Usuarios u ON t.id_empleado = u.id_empleado
          ORDER BY t.fecha_registro DESC`, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.put('/api/tickets/:id/status', (req, res) => {
  const { estado, notas_dsi, atendido_por, serie_equipo } = req.body;
  db.run(`UPDATE Tickets SET estado = ?, notas_dsi = ?, atendido_por = ?, serie_equipo = ? WHERE id_ticket = ?`,
    [estado, notas_dsi, atendido_por, serie_equipo, req.params.id], function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Ticket updated" });
  });
});

// Technical user management endpoints
app.get('/api/tecnicos', (req, res) => {
  db.all('SELECT usuario, nombre FROM Tecnicos', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

app.post('/api/tecnicos', (req, res) => {
  const { usuario, nombre, password } = req.body;
  if (!usuario || !nombre || !password) {
    return res.status(400).json({ error: "Todos los campos son obligatorios" });
  }
  const hash = hashPassword(password);
  db.run('INSERT INTO Tecnicos (usuario, password_hash, nombre) VALUES (?, ?, ?)',
    [usuario.trim().toLowerCase(), nombre.trim(), hash], function(err) {
      if (err) {
        if (err.message.includes('UNIQUE')) {
          return res.status(409).json({ error: "El nombre de usuario ya existe" });
        }
        return res.status(500).json({ error: err.message });
      }
      res.json({ success: true });
  });
});

app.put('/api/tecnicos/:usuario/password', (req, res) => {
  const { password } = req.body;
  if (!password) {
    return res.status(400).json({ error: "La contraseña es obligatoria" });
  }
  const hash = hashPassword(password);
  db.run('UPDATE Tecnicos SET password_hash = ? WHERE usuario = ?',
    [hash, req.params.usuario], function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true });
  });
});

app.delete('/api/tecnicos/:usuario', (req, res) => {
  const { usuario } = req.params;
  if (usuario === 'dsiadmin') {
    return res.status(400).json({ error: "No se puede eliminar el administrador principal" });
  }
  db.run('DELETE FROM Tecnicos WHERE usuario = ?', [usuario], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ success: true });
  });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
