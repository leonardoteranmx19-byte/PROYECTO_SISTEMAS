import pandas as pd
import sqlite3
import re
import os
import math

def normalize_data():
    excel_path = "Formato de reportes diarios.xlsx"
    db_path = "dsi_database.db"
    
    if not os.path.exists(excel_path):
        print(f"Error: No se encontró el archivo {excel_path}")
        return

    print("Leyendo archivo de Excel...")
    try:
        df = pd.read_excel(excel_path)
    except Exception as e:
        print(f"Error al leer Excel: {e}")
        return
        
    # Crear conexión SQLite
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    
    # Crear tablas
    cursor.executescript('''
    DROP TABLE IF EXISTS Usuarios;
    CREATE TABLE Usuarios (
        id_empleado TEXT PRIMARY KEY,
        nombre_completo TEXT,
        telefono_celular TEXT,
        correo_electronico TEXT,
        area_puesto TEXT,
        delegacion_distrito TEXT
    );

    DROP TABLE IF EXISTS Equipos;
    CREATE TABLE Equipos (
        serie TEXT PRIMARY KEY,
        mac_address TEXT,
        marca TEXT,
        modelo TEXT,
        activo TEXT,
        detalles_tecnicos TEXT
    );

    DROP TABLE IF EXISTS Tickets;
    CREATE TABLE Tickets (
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
    );
    ''')
    
    print("Tablas creadas. Procesando registros...")

    def clean_str(val):
        if pd.isna(val) or val is None:
            return ""
        if isinstance(val, float) and math.isnan(val):
            return ""
        return str(val).strip()

    def map_category(solicitud):
        sol = clean_str(solicitud).lower()
        if not sol:
            return "Soporte General (Otro motivo)"
            
        if "recert" in sol or "recec" in sol:
            return "Recertificación del equipo"
        elif "cert" in sol:
            return "Certificación del equipo"
        elif "veridium" in sol or "vrd" in sol or "verid" in sol:
            if "cambio" in sol or "dispos" in sol or "otro" in sol:
                return "Cambio de dispositivo de Veridium ID"
            return "Enrolamiento a Veridium ID"
        elif "diag" in sol:
            return "Diagnóstico de equipo (Hardware / Dictamen)"
        elif "wifi" in sol or "wi-fi" in sol:
            if "pantitlan" in sol or "pan" in sol:
                return "WIFI CDO Pantitlán"
            return "WIFI Torre Mitikah"
        elif "vpn" in sol:
            return "VPN Chromebook"
        elif "licencia" in sol or "office" in sol or "365" in sol or "m365" in sol:
            if "google" in sol or "chromebook" in sol:
                return "Licencia de Google / Chromebook"
            return "Licencia Microsoft 365 (Office)"
        elif "okta" in sol:
            if "cambio" in sol or "dispos" in sol:
                return "Cambio de dispositivo de OKTA Verify"
            elif "error" in sol or "falla" in sol or "verif" in sol:
                return "Verificación / Error de OKTA Verify"
            return "Configuración de OKTA Verify"
        elif "authenticator" in sol or "microsoft auth" in sol:
            return "Vinculación de Autenticador de Microsoft"
        elif "contraseña" in sol or "password" in sol or "pass" in sol:
            if "correo" in sol or "mail" in sol or "outlook" in sol:
                return "Restablecimiento de contraseña de correo"
            return "Restablecimiento de contraseña de Windows"
        elif "carbon" in sol or "black" in sol or "cb" in sol:
            return "Desbloqueo de Carbon Black"
        elif "sap" in sol:
            return "Instalación de SAP GUI"
        elif "correo" in sol or "outlook" in sol or "mail" in sol:
            if "intune" in sol or "portal" in sol or "empresa" in sol:
                return "Configuración de Correo en Celular (Portal Empresa / Intune)"
            return "Configuración de Correo en Celular (Normal)"
        elif "kernel" in sol:
            return "Revisión de errores de Kernel (DESCONTINUADO)"
        else:
            return "Soporte General (Otro motivo)"


    usuarios_dict = {}
    equipos_dict = {}
    tickets = []

    for index, row in df.iterrows():
        # Parsing User
        ne = clean_str(row.get('Numero de empleado', ''))
        nombre = clean_str(row.get('Nombre completo', ''))
        
        # Ignorar filas vacias
        if not ne and not nombre:
            continue
            
        # Si no hay NE pero hay nombre, usamos el nombre como ID temporal
        if not ne:
            ne = f"UNK-{index}"

        telefono = clean_str(row.get('Telefono Celular', ''))
        area = clean_str(row.get('Area', ''))
        delegacion = clean_str(row.get('Delegacion', ''))
        
        # Parsing Equipo
        serie = clean_str(row.get('Serie', ''))
        modelo = clean_str(row.get('Modelo ', ''))
        marca = clean_str(row.get('Marca', ''))
        activo = clean_str(row.get('Activo', ''))
        
        # Parsing Ticket
        fecha = clean_str(row.get('Fecha', ''))
        solicitud_cruda = clean_str(row.get('Solicitud', ''))
        estado_crudo = clean_str(row.get('Estado', ''))
        
        categoria_normalizada = map_category(solicitud_cruda)
        
        # Mapear estados a PENDIENTE, EN PROCESO, TERMINADO
        estado_norm = "TERMINADO" # La mayoría en el histórico ya están terminados
        if "pend" in estado_crudo.lower():
            estado_norm = "PENDIENTE"
        elif "proc" in estado_crudo.lower():
            estado_norm = "EN PROCESO"
            
        # Guardar usuario
        if ne not in usuarios_dict:
            usuarios_dict[ne] = (ne, nombre, telefono, "", area, delegacion)
            
        # Guardar equipo si hay serie
        serie_val = serie if serie else None
        if serie_val and serie_val not in equipos_dict:
            equipos_dict[serie_val] = (serie_val, "", marca, modelo, activo, "")
            
        # Generar ticket
        tickets.append((
            fecha, ne, serie_val, categoria_normalizada, estado_norm, solicitud_cruda, estado_crudo, "Histórico", ""
        ))

    # Insertar en BD
    cursor.executemany('''
        INSERT OR REPLACE INTO Usuarios (id_empleado, nombre_completo, telefono_celular, correo_electronico, area_puesto, delegacion_distrito)
        VALUES (?, ?, ?, ?, ?, ?)
    ''', list(usuarios_dict.values()))
    
    cursor.executemany('''
        INSERT OR REPLACE INTO Equipos (serie, mac_address, marca, modelo, activo, detalles_tecnicos)
        VALUES (?, ?, ?, ?, ?, ?)
    ''', list(equipos_dict.values()))
    
    cursor.executemany('''
        INSERT INTO Tickets (fecha_registro, id_empleado, serie_equipo, solicitud_categoria, estado, descripcion_problema, notas_dsi, atendido_por, ticket_servicenow)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    ''', tickets)

    conn.commit()
    conn.close()
    
    print(f"Base de datos poblada exitosamente.")
    print(f"Usuarios insertados: {len(usuarios_dict)}")
    print(f"Equipos insertados: {len(equipos_dict)}")
    print(f"Tickets insertados: {len(tickets)}")

if __name__ == "__main__":
    normalize_data()
