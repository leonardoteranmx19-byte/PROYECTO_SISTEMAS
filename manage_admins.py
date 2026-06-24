import sqlite3
import os
import sys

# Try importing werkzeug. If not installed, guide the user
try:
    from werkzeug.security import generate_password_hash
except ImportError:
    print("Error: Se necesita la librería 'werkzeug' para cifrar las contraseñas.")
    print("Por favor instala las dependencias primero ejecutando: python -m pip install flask")
    sys.exit(1)

DB_PATH = "dsi_database.db"

def get_db_connection():
    if not os.path.exists(DB_PATH):
        print(f"Error: No se encontró la base de datos en {DB_PATH}")
        print("Asegúrate de ejecutar primero la aplicación para inicializar la base de datos.")
        sys.exit(1)
    return sqlite3.connect(DB_PATH)

def list_admins():
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT usuario, nombre FROM Tecnicos")
    users = cursor.fetchall()
    conn.close()
    
    print("\n--- Lista de Técnicos DSI ---")
    if not users:
        print("No hay técnicos registrados.")
    for u in users:
        print(f"Usuario: {u[0]} | Nombre: {u[1]}")
    print("-----------------------------\n")

def create_admin():
    usuario = input("Ingrese el nombre de usuario (ej. jsmith): ").strip().lower()
    if not usuario:
        print("Error: El usuario no puede estar vacío.")
        return
        
    nombre = input("Ingrese el nombre completo del técnico: ").strip()
    password = input("Ingrese la contraseña: ").strip()
    if len(password) < 6:
        print("Error: La contraseña debe tener al menos 6 caracteres.")
        return
        
    password_hash = generate_password_hash(password)
    
    conn = get_db_connection()
    cursor = conn.cursor()
    try:
        cursor.execute("INSERT INTO Tecnicos (usuario, password_hash, nombre) VALUES (?, ?, ?)",
                       (usuario, password_hash, nombre))
        conn.commit()
        print(f"\n¡Éxito! El técnico '{usuario}' ha sido creado correctamente.\n")
    except sqlite3.IntegrityError:
        print(f"\nError: El usuario '{usuario}' ya existe.\n")
    finally:
        conn.close()

def change_password():
    usuario = input("Ingrese el usuario al que desea cambiar la contraseña: ").strip().lower()
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM Tecnicos WHERE usuario = ?", (usuario,))
    user = cursor.fetchone()
    if not user:
        print(f"\nError: El usuario '{usuario}' no existe.\n")
        conn.close()
        return
        
    password = input("Ingrese la nueva contraseña: ").strip()
    if len(password) < 6:
        print("Error: La contraseña debe tener al menos 6 caracteres.")
        conn.close()
        return
        
    password_hash = generate_password_hash(password)
    cursor.execute("UPDATE Tecnicos SET password_hash = ? WHERE usuario = ?", (password_hash, usuario))
    conn.commit()
    conn.close()
    print(f"\n¡Éxito! Contraseña de '{usuario}' actualizada correctamente.\n")

def delete_admin():
    usuario = input("Ingrese el usuario a eliminar: ").strip().lower()
    if usuario == 'dsiadmin':
        print("\nError: No se puede eliminar el usuario administrador por defecto 'dsiadmin'.\n")
        return
        
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM Tecnicos WHERE usuario = ?", (usuario,))
    user = cursor.fetchone()
    if not user:
        print(f"\nError: El usuario '{usuario}' no existe.\n")
        conn.close()
        return
        
    confirm = input(f"¿Está seguro de eliminar al técnico '{usuario}'? (s/n): ").strip().lower()
    if confirm == 's':
        cursor.execute("DELETE FROM Tecnicos WHERE usuario = ?", (usuario,))
        conn.commit()
        print(f"\nTécnico '{usuario}' eliminado.\n")
    else:
        print("\nOperación cancelada.\n")
    conn.close()

def main():
    while True:
        print("=============================")
        print("  GESTOR DE TÉCNICOS DSI     ")
        print("=============================")
        print("1. Listar técnicos")
        print("2. Registrar nuevo técnico")
        print("3. Cambiar contraseña de técnico")
        print("4. Eliminar técnico")
        print("5. Salir")
        print("=============================")
        opcion = input("Seleccione una opción (1-5): ").strip()
        
        if opcion == '1':
            list_admins()
        elif opcion == '2':
            create_admin()
        elif opcion == '3':
            change_password()
        elif opcion == '4':
            delete_admin()
        elif opcion == '5':
            print("¡Adiós!")
            break
        else:
            print("\nOpción no válida. Intente de nuevo.\n")

if __name__ == "__main__":
    main()
