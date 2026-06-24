import os
import io
import sqlite3
from datetime import datetime, timezone
from flask import Flask, request, jsonify, render_template, send_file, session, redirect, url_for
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__, template_folder="templates", static_folder="static")
app.secret_key = 'dsi_support_secret_key_2026'
CORS(app)

DB_PATH = os.path.join(os.path.dirname(__file__), '..', '..', 'dsi_database.db')

def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def initialize_tables():
    conn = get_db_connection()
    cursor = conn.cursor()
    
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS Usuarios (
            id_empleado TEXT PRIMARY KEY,
            nombre_completo TEXT,
            telefono_celular TEXT,
            correo_electronico TEXT,
            area_puesto TEXT,
            delegacion_distrito TEXT
        )
    ''')
    
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS Equipos (
            serie TEXT PRIMARY KEY,
            mac_address TEXT,
            marca TEXT,
            modelo TEXT,
            activo TEXT,
            detalles_tecnicos TEXT
        )
    ''')
    
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS Tickets (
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
        )
    ''')
    
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS Tecnicos (
            usuario TEXT PRIMARY KEY,
            password_hash TEXT,
            nombre TEXT
        )
    ''')
    
    cursor.execute("SELECT * FROM Tecnicos WHERE usuario = 'dsiadmin'")
    if cursor.fetchone() is None:
        default_hash = generate_password_hash('DsiRegional2026')
        cursor.execute("INSERT INTO Tecnicos (usuario, password_hash, nombre) VALUES ('dsiadmin', ?, 'Administrador DSI')", (default_hash,))
    
    conn.commit()
    conn.close()

# Initialize tables on startup
initialize_tables()

# ─────────────────────────────────────────────
# Page Routes & Authentication
# ─────────────────────────────────────────────

@app.route('/')
def preregistro():
    """Portal del Usuario — Prerregistro (accesible via QR)"""
    return render_template('preregistro.html')

@app.route('/admin')
def admin():
    """Portal DSI / Administrador — Dashboard de gestión (Protegido)"""
    if not session.get('logged_in'):
        return redirect(url_for('login'))
    return render_template('admin.html')

@app.route('/login', methods=['GET', 'POST'])
def login():
    if request.method == 'POST':
        if request.is_json:
            data = request.json
            usuario = data.get('usuario')
            password = data.get('password')
        else:
            usuario = request.form.get('usuario')
            password = request.form.get('password')
            
        conn = get_db_connection()
        tecnico = conn.execute('SELECT * FROM Tecnicos WHERE usuario = ?', (usuario,)).fetchone()
        conn.close()
        
        if tecnico and check_password_hash(tecnico['password_hash'], password):
            session['logged_in'] = True
            session['usuario'] = usuario
            session['nombre'] = tecnico['nombre']
            if request.is_json:
                return jsonify({"success": True})
            return redirect(url_for('admin'))
        else:
            if request.is_json:
                return jsonify({"success": False, "message": "Usuario o contraseña incorrectos"}), 401
            return render_template('login.html', error="Usuario o contraseña incorrectos")
            
    if session.get('logged_in'):
        return redirect(url_for('admin'))
    return render_template('login.html')

@app.route('/logout')
def logout():
    session.clear()
    return redirect(url_for('login'))

# ─────────────────────────────────────────────
# API Routes
# ─────────────────────────────────────────────

@app.route('/api/users/<string:id>', methods=['GET'])
def get_user(id):
    conn = get_db_connection()
    user = conn.execute('SELECT * FROM Usuarios WHERE id_empleado = ?', (id,)).fetchone()
    conn.close()
    
    if user is None:
        return jsonify({"message": "User not found"})
    return jsonify(dict(user))

@app.route('/api/users/<string:id>/equipment', methods=['GET'])
def get_user_equipment(id):
    """Returns the last equipment associated with a user via their tickets"""
    conn = get_db_connection()
    equipo = conn.execute('''
        SELECT e.* FROM Equipos e
        INNER JOIN Tickets t ON t.serie_equipo = e.serie
        WHERE t.id_empleado = ?
        ORDER BY t.fecha_registro DESC
        LIMIT 1
    ''', (id,)).fetchone()
    conn.close()
    
    if equipo is None:
        return jsonify({"message": "No equipment found"})
    return jsonify(dict(equipo))

@app.route('/api/tickets', methods=['POST'])
def create_ticket():
    data = request.json
    id_empleado = data.get('id_empleado')
    nombre_completo = data.get('nombre_completo')
    telefono_celular = data.get('telefono_celular')
    correo_electronico = data.get('correo_electronico')
    area_puesto = data.get('area_puesto')
    delegacion_distrito = data.get('delegacion_distrito')
    solicitud_categoria = data.get('solicitud_categoria')
    
    conn = get_db_connection()
    cursor = conn.cursor()
    
    try:
        # 1. Upsert User
        cursor.execute('''
            INSERT OR REPLACE INTO Usuarios (id_empleado, nombre_completo, telefono_celular, correo_electronico, area_puesto, delegacion_distrito)
            VALUES (?, ?, ?, ?, ?, ?)
        ''', (id_empleado, nombre_completo, telefono_celular, correo_electronico, area_puesto, delegacion_distrito))
        
        # 2. Create Ticket
        fecha = datetime.now(timezone.utc).isoformat()
        cursor.execute('''
            INSERT INTO Tickets (fecha_registro, id_empleado, solicitud_categoria, estado)
            VALUES (?, ?, ?, 'PENDIENTE')
        ''', (fecha, id_empleado, solicitud_categoria))
        
        ticket_id = cursor.lastrowid
        conn.commit()
        
        return jsonify({"message": "Ticket created", "id_ticket": ticket_id})
    except Exception as e:
        conn.rollback()
        return jsonify({"error": str(e)}), 500
    finally:
        conn.close()

@app.route('/api/tickets', methods=['GET'])
def get_tickets():
    conn = get_db_connection()
    tickets = conn.execute('''
        SELECT t.*, u.nombre_completo, u.telefono_celular, u.correo_electronico, u.area_puesto, u.delegacion_distrito 
        FROM Tickets t 
        LEFT JOIN Usuarios u ON t.id_empleado = u.id_empleado
        ORDER BY t.fecha_registro DESC
    ''').fetchall()
    conn.close()
    
    return jsonify([dict(t) for t in tickets])

@app.route('/api/tickets/<int:id>/status', methods=['PUT'])
def update_ticket_status(id):
    data = request.json
    estado = data.get('estado')
    notas_dsi = data.get('notas_dsi')
    atendido_por = data.get('atendido_por')
    serie_equipo = data.get('serie_equipo')
    
    conn = get_db_connection()
    cursor = conn.cursor()
    
    try:
        cursor.execute('''
            UPDATE Tickets 
            SET estado = ?, notas_dsi = ?, atendido_por = ?, serie_equipo = ? 
            WHERE id_ticket = ?
        ''', (estado, notas_dsi, atendido_por, serie_equipo, id))
        conn.commit()
        return jsonify({"message": "Ticket updated"})
    except Exception as e:
        conn.rollback()
        return jsonify({"error": str(e)}), 500
    finally:
        conn.close()

# ─────────────────────────────────────────────
# Export to Excel
# ─────────────────────────────────────────────

@app.route('/api/export/excel', methods=['GET'])
def export_excel():
    """Export filtered tickets as a clean .xlsx file"""
    try:
        import pandas as pd
    except ImportError:
        return jsonify({"error": "pandas not installed"}), 500
    
    date_filter = request.args.get('filter', 'all')
    search_query = request.args.get('q', '').strip()
    
    query = '''
        SELECT 
            t.id_ticket AS "# Ticket",
            t.fecha_registro AS "Fecha",
            t.id_empleado AS "NE",
            u.nombre_completo AS "Nombre",
            u.telefono_celular AS "Teléfono",
            u.correo_electronico AS "Correo Electrónico",
            u.area_puesto AS "Área / Puesto",
            u.delegacion_distrito AS "Delegación / Distrito",
            t.solicitud_categoria AS "Motivo de Soporte",
            t.estado AS "Estado",
            t.notas_dsi AS "Notas DSI",
            t.atendido_por AS "Atendido Por",
            t.serie_equipo AS "Serie Equipo"
        FROM Tickets t
        LEFT JOIN Usuarios u ON t.id_empleado = u.id_empleado
        WHERE 1=1
    '''
    params = []
    
    if date_filter == 'today':
        query += " AND date(t.fecha_registro) = date('now')"
    elif date_filter == 'week':
        query += " AND date(t.fecha_registro) >= date('now', '-7 days')"
    elif date_filter == 'month':
        query += " AND date(t.fecha_registro) >= date('now', 'start of month')"
        
    if search_query:
        query += ''' AND (
            u.nombre_completo LIKE ? OR 
            t.id_empleado LIKE ? OR 
            t.solicitud_categoria LIKE ? OR 
            u.delegacion_distrito LIKE ? OR 
            CAST(t.id_ticket AS TEXT) LIKE ?
        )'''
        like_val = f"%{search_query}%"
        params.extend([like_val, like_val, like_val, like_val, like_val])
        
    query += " ORDER BY t.fecha_registro DESC"
    
    conn = get_db_connection()
    df = pd.read_sql_query(query, conn, params=params)
    conn.close()
    
    output = io.BytesIO()
    with pd.ExcelWriter(output, engine='openpyxl') as writer:
        df.to_excel(writer, index=False, sheet_name='Reporte DSI')
    output.seek(0)
    
    filename = f"Reporte_DSI_{datetime.now().strftime('%Y%m%d_%H%M')}.xlsx"
    return send_file(output, download_name=filename, as_attachment=True, mimetype='application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')

# ─────────────────────────────────────────────
# Technical Admin Account APIs (Protected)
# ─────────────────────────────────────────────

@app.route('/api/tecnicos', methods=['GET'])
def get_tecnicos():
    if not session.get('logged_in'):
        return jsonify({"error": "Unauthorized"}), 401
    conn = get_db_connection()
    tecnicos = conn.execute('SELECT usuario, nombre FROM Tecnicos').fetchall()
    conn.close()
    return jsonify([dict(t) for t in tecnicos])

@app.route('/api/tecnicos', methods=['POST'])
def create_tecnico():
    if not session.get('logged_in'):
        return jsonify({"error": "Unauthorized"}), 401
    data = request.json
    usuario = data.get('usuario', '').strip().lower()
    nombre = data.get('nombre', '').strip()
    password = data.get('password', '').strip()
    
    if not usuario or not nombre or not password:
        return jsonify({"error": "Todos los campos son obligatorios"}), 400
        
    password_hash = generate_password_hash(password)
    
    conn = get_db_connection()
    cursor = conn.cursor()
    try:
        cursor.execute('INSERT INTO Tecnicos (usuario, password_hash, nombre) VALUES (?, ?, ?)',
                       (usuario, password_hash, nombre))
        conn.commit()
        return jsonify({"success": True})
    except sqlite3.IntegrityError:
        return jsonify({"error": "El nombre de usuario ya existe"}), 409
    finally:
        conn.close()

@app.route('/api/tecnicos/<string:usuario>/password', methods=['PUT'])
def update_tecnico_password(usuario):
    if not session.get('logged_in'):
        return jsonify({"error": "Unauthorized"}), 401
    data = request.json
    password = data.get('password', '').strip()
    
    if not password:
        return jsonify({"error": "La contraseña es obligatoria"}), 400
        
    password_hash = generate_password_hash(password)
    
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('UPDATE Tecnicos SET password_hash = ? WHERE usuario = ?', (password_hash, usuario))
    conn.commit()
    conn.close()
    return jsonify({"success": True})

@app.route('/api/tecnicos/<string:usuario>', methods=['DELETE'])
def delete_tecnico(usuario):
    if not session.get('logged_in'):
        return jsonify({"error": "Unauthorized"}), 401
    if usuario == 'dsiadmin':
        return jsonify({"error": "No se puede eliminar el administrador principal"}), 400
        
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute('DELETE FROM Tecnicos WHERE usuario = ?', (usuario,))
    conn.commit()
    conn.close()
    return jsonify({"success": True})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
