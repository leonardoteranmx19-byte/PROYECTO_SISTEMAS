# DOCUMENTACIÓN DE SISTEMA: APLICACIÓN SOPORTE DSI (v1.0)
**Mesa de Control de Soporte Técnico Regional y Automatización de Bitácoras**

**Presentado por:** Soporte a la Operación para el uso de Sistemas Regional / DSI  
**Fecha de Entrega:** 09 de Junio del 2026  
**Versión:** v1.0  

---

## Tabla de Contenido
1. [Introducción del Proyecto](#1-introducción-del-proyecto)
2. [Objetivos Estratégicos del Proyecto](#2-objetivos-estratégicos-del-proyecto)
3. [Antecedentes y Necesidad Real del Proyecto](#3-antecedentes-y-necesidad-real-del-proyecto)
   - 3.1. [Situación Original y Diagnóstico Operativo](#31-situación-original-y-diagnóstico-operativo)
   - 3.2. [Impacto en la Gobernanza Operativa Regional](#32-impacto-en-la-gobernanza-operativa-regional)
4. [Objetivo General](#4-objetivo-general)
5. [Alcance del Proyecto y Desglose Detallado de Módulos](#5-alcance-del-proyecto-y-desglose-detallado-de-módulos)
   - 5.1. [Portal de Prerregistro Inteligente (Acceso QR)](#51-portal-de-prerregistro-inteligente-acceso-qr)
   - 5.2. [Dashboard de Control DSI (Tablero Kanban)](#52-dashboard-de-control-dsi-tablero-kanban)
   - 5.3. [Generador Automático de Plantilla para Service Now](#53-generador-automático-de-plantilla-para-service-now)
   - 5.4. [Exportación de Reportes a Excel (pandas/openpyxl)](#54-exportación-de-reportes-a-excel-pandasopenpyxl)
   - 5.5. [Script de Normalización y Migración Histórica](#55-script-de-normalización-y-migración-histórica)
6. [Modelo de Base de Datos Relacional (SQLite)](#6-modelo-de-base-de-datos-relacional-sqlite)
7. [Arquitectura del Flujo y Roles](#7-arquitectura-del-flujo-y-roles)
   - 7.1. [Definición de Roles y Atribuciones](#71-definición-de-roles-y-atribuciones)
   - 7.2. [El Flujo de Trabajo Automatizado](#72-el-flujo-de-trabajo-automatizado)
8. [Requerimientos de Infraestructura y Compatibilidad](#8-requerimientos-de-infraestructura-y-compatibilidad)
9. [Estado Actual de Entrega e Instrucciones de Despliegue](#9-estado-actual-de-entrega-e-instrucciones-de-despliegue)

---

## 1. Introducción del Proyecto
La **Aplicación Soporte DSI (v1.0)** es una solución tecnológica e institucional desarrollada de manera interna para unificar, gobernar y auditar el flujo de registro de soporte técnico presencial en la oficina de DSI. El sistema funciona como una **Mesa de Control digitalizada** que sustituye el uso de bitácoras manuales e informales, automatizando el prerregistro del usuario mediante el escaneo de un código QR y enlazando los tickets a una base de datos centralizada.

La plataforma destaca por su alta eficiencia operativa: permite a los colaboradores que asisten a soporte registrar su visita de forma autónoma. Si el empleado ya ha asistido anteriormente, el sistema autocompleta sus datos de contacto y área a partir de su Número de Empleado (NE) en un segundo. Al finalizar la atención, el sistema genera dinámicamente plantillas formateadas listas para copiarse con un solo clic y pegarse en **Service Now**, erradicando los tiempos muertos de captura manual y los errores tipográficos.

---

## 2. Objetivos Estratégicos del Proyecto
El desarrollo e implementación de esta plataforma responde a tres metas operativas fundamentales:
* **Optimización en la Recepción de Usuarios:** Reducir a cero la necesidad de que el técnico de DSI capture manualmente los datos generales del colaborador (Nombre, Teléfono, Área, Distrito) al momento de recibirlo.
* **Estandarización y Calidad de la Información:** Estructurar y categorizar de forma rígida los motivos de solicitud y los estados del soporte técnico, eliminando la escritura libre y garantizando reportes limpios.
* **Integración Eficiente con Service Now:** Automatizar la redacción de las bitácoras de diagnóstico y resolución mediante plantillas estandarizadas que se copian al portapapeles del técnico, permitiendo agilizar el cierre de casos en la herramienta institucional corporativa.

---

## 3. Antecedentes y Necesidad Real del Proyecto

### 3.1. Situación Original y Diagnóstico Operativo
Previo al desarrollo de la aplicación, el control de las visitas presenciales a soporte DSI se registraba a través del archivo `Formato de reportes diarios.xlsx`. Tras un análisis detallado de esta bitácora (que contiene 623 registros y 17 columnas), se detectaron problemas críticos que afectaban la gobernanza de la información:
1. **Desplazamiento de Columnas:** Información de hardware (como números de serie, marcas y modelos) se encontraba frecuentemente desplazada en columnas de red (direcciones MAC) o texto de observaciones, invalidando el uso de filtros directos.
2. **Campos Huérfanos y Desorganizados:** Columnas adicionales sin nombre formal (`Unnamed: 12` a `Unnamed: 16`) almacenaban sin control direcciones de correo electrónico, descripciones libres de fallas (*"Office no oficial"*, *"Problema con Pre certificado"*), nombres de terceros o estatus administrativos sueltos.
3. **Inconsistencia en Categorías de Solicitud:** Al no existir un catálogo validado, se registraron múltiples variaciones para el mismo concepto (por ejemplo, `VERIDIUM`, `VRD`, `VERI`, `CONTRASEÑA Y VERIDIUM` se referían al mismo trámite).
4. **Estados Ambiguos:** La columna de `Estado` contenía descripciones clínicas de soporte (*"REINICIO DE PLACA CON FORZADO"*, *"ANULACION DE GARANTIA"*), nombres de técnicos en mayúsculas o abreviaciones confusas (`EP`, `EP*`, `T`, `TERMINADO`, `TERMNADO`).

### 3.2. Impacto en la Gobernanza Operativa Regional
La dispersión y desorden del archivo Excel impedía al equipo de DSI generar estadísticas confiables sobre los tipos de soportes más comunes, calcular tiempos reales de atención o identificar fallas masivas en equipos o distritos. La implementación de la **Aplicación Soporte DSI** centraliza la base de datos bajo un motor SQL relacional, suprime por completo las capturas libres mediante formularios cerrados e inteligentes y provee herramientas de exportación limpia para auditorías y toma de decisiones.

---

## 4. Objetivo General
El objetivo general de la **Aplicación Soporte DSI (v1.0)** es centralizar, estandarizar y automatizar el flujo de atención del soporte técnico presencial de DSI a través de un ecosistema web local. El sistema conecta un portal de prerregistro autogestionado por código QR con un panel Kanban operativo para los técnicos, facilitando la consulta de datos históricos de usuarios, controlando los estatus de atención de forma interactiva y acelerando la transcripción de bitácoras a Service Now mediante plantillas autogeneradas.

---

## 5. Alcance del Proyecto y Desglose Detallado de Módulos

El alcance de la plataforma cubre la gestión del ciclo de soporte de la oficina regional a través de dos interfaces web principales y servicios API locales:

### 5.1. Portal de Prerregistro Inteligente (Acceso QR)
Es la interfaz responsiva orientada al colaborador que acude al área de DSI. Diseñada para operar desde teléfonos celulares o laptops mediante el escaneo de un código QR. Sirve para capturar la visita en un flujo estructurado de pasos:
* **Búsqueda por NE (Paso 1):** El usuario ingresa su Número de Empleado (NE). El sistema realiza una consulta asíncrona (fetch) al backend para verificar si ya está registrado en la base de datos de usuarios.
* **Autocompletado / Captura (Paso 2):**
  * *Si existe:* El sistema le da la bienvenida personalizada con su nombre completo, puesto y distrito. Si el usuario no tiene correo o teléfono celular en la base de datos, se habilitan casillas específicas de entrada para solicitar completarlos antes del envío.
  * *Si es nuevo:* Despliega campos de llenado obligatorio para capturar su Nombre Completo, Teléfono Celular, Correo Electrónico (con dominio corporativo `@totalplay.com.mx`), Área/Puesto y Delegación/Distrito.
  * *Validación de Correo Corporativo:* Se restringe el ingreso de correos electrónicos a dominios `@totalplay.com.mx`. En caso de que el colaborador no posea correo empresarial, puede marcar la casilla **"No tengo correo corporativo"**, lo cual deshabilita la validación e inserta la nota predeterminada *"No cuenta con correo corporativo"* de forma automática.
* **Motivo del Soporte (Paso 3):** Despliega un catálogo estandarizado para clasificar la solicitud (Certificación, Veridium, Diagnóstico, Accesos, Conectividad, etc.).
* **Confirmación (Paso 4):** Al confirmar, los datos se envían por `POST /api/tickets`, se crea el ticket en estatus **PENDIENTE** y se muestra un mensaje de éxito en pantalla.

### 5.2. Dashboard de Control DSI (Tablero Kanban)
Es el centro de control exclusivo del personal técnico de DSI. Permite gestionar y monitorear la fila de espera en tiempo real a través de un tablero Kanban estructurado en tres columnas de estatus:
* **Pendientes (Amarillo):** Muestra los tickets de los colaboradores recién prerregistrados a través del QR.
* **En Proceso (Azul):** Enlista los tickets de los usuarios que están siendo atendidos en ese momento.
* **Terminados (Esmeralda):** Muestra el historial de tickets resueltos en el turno actual.
* **Filtros Dinámicos (Usuario, Ticket y Fechas):** El técnico puede escribir en el buscador superior para filtrar dinámicamente por Nombre, NE, Delegación o **Número de Ticket**. Además, un selector en la cabecera permite segmentar las columnas Kanban por rangos temporales: *Todo el Historial*, *Hoy*, *Semana Actual*, y *Mes Actual*.
* **Comportamiento de Botones Operativos:**
  * Al hacer clic en un ticket de **Pendientes**, se abre un modal con el detalle del usuario y el botón **"Iniciar Atención"**. Al pulsarlo, el backend actualiza el estado del ticket en la base de datos a `EN PROCESO`.
  * Al hacer clic en un ticket **En Proceso**, el modal muestra dos campos requeridos: `Notas DSI (Diagnóstico/Resolución)` y `Atendido por (Nombre del técnico)`. Al guardar la información, se presiona **"Marcar Terminado"** y el ticket se mueve al estado final `TERMINADO`.

### 5.3. Generador Automático de Plantilla para Service Now
Cuando un ticket pasa a estado `TERMINADO`, el panel Kanban habilita en su modal el botón de **"Copiar Plantilla"**. Al ser pulsado por el técnico, el sistema construye una bitácora estructurada y la guarda en el portapapeles (`Ctrl + V`) del sistema operativo, con el siguiente formato estricto:

```text
[SOPORTE DSI REGIONAL]
Colaborador: [Nombre del Colaborador] (NE: [Número de Empleado])
Área: [Área o Puesto] | Distrito: [Delegación o Distrito]
Contacto: [Teléfono Celular] | Correo: [Correo Electrónico]
---
DETALLE DE SOPORTE: [Motivo de Soporte, ej. VERIDIUM]
[Notas DSI del diagnóstico y resolución ingresadas por el técnico...]
---
Estatus: Terminado
Atendido por: [Nombre del Técnico DSI]
```

### 5.4. Exportación de Reportes a Excel (pandas/openpyxl)
La aplicación cuenta con el servicio en el backend `GET /api/export/excel`. Al acceder a esta ruta, el servidor consulta la base de datos y genera al vuelo un archivo de Excel binario (`.xlsx`). Este reporte acepta filtros de fecha y búsqueda, permitiendo exportar únicamente las coincidencias de búsqueda por usuario o número de ticket y el periodo temporal seleccionado (*Mes Actual*, *Semana Actual*, etc.), ordenado cronológicamente de forma descendente.

### 5.5. Script de Normalización y Migración Histórica (`normalize_data.py`)
Para garantizar la consistencia en el lanzamiento del sistema, se desarrolló un script independiente en Python. Este script:
1. Lee la bitácora anterior `Formato de reportes diarios.xlsx`.
2. Limpia los espacios y valores nulos.
3. Extrae la información de las columnas desalineadas (MACs, series) y mapea las categorías crudas e informales de solicitud (ej. `VRD`, `veridium access`) al catálogo estándar.
4. Mapea y limpia el estado a la terna oficial (`PENDIENTE`, `EN PROCESO`, `TERMINADO`).
5. Genera la base de datos relacional inicial `dsi_database.db`, poblando las tablas de Usuarios, Equipos y Tickets con los históricos migrados.

---

## 6. Modelo de Base de Datos Relacional (SQLite)
El sistema abandona las bitácoras planas de una sola hoja y adopta una estructura de base de datos relacional para evitar la redundancia y garantizar la integridad de los datos.

```mermaid
erDiagram
    Usuarios ||--o{ Tickets : solicita
    Equipos ||--o{ Tickets : "asociado a"
    
    Usuarios {
        string id_empleado PK "Número de Empleado (NE)"
        string nombre_completo
        string telefono_celular
        string correo_electronico
        string area_puesto
        string delegacion_distrito
    }
    
    Equipos {
        string serie PK "Número de Serie del Equipo"
        string mac_address
        string marca
        string modelo
        string activo "Número de Activo / Inventario"
        string detalles_tecnicos
    }
    
    Tickets {
        int id_ticket PK "Auto-incremental"
        string fecha_registro "ISO-8601 UTC timestamp"
        string id_empleado FK "NE del Solicitante"
        string serie_equipo FK "Serie de la Computadora (Opcional)"
        string solicitud_categoria "Categoría Normalizada"
        string estado "PENDIENTE / EN PROCESO / TERMINADO"
        text descripcion_problema "Reporte inicial del usuario"
        text notas_dsi "Notas de resolución de DSI"
        string atendido_por "Nombre del técnico DSI"
        string ticket_servicenow "ID de Service Now (Opcional)"
    }
```

---

## 7. Arquitectura del Flujo y Roles

### 7.1. Definición de Roles y Atribuciones
* **Colaborador (Usuario Final / Peticionario):**
  * *Acceso:* Únicamente al Portal de Prerregistro QR.
  * *Atribuciones:* Buscar su NE, autocompletar su información de contacto (si ya está registrado), actualizar su información (si es necesario) y enviar su motivo de soporte.
* **Técnico DSI (Operador / Administrador):**
  * *Acceso:* Al Dashboard de Control DSI y a la exportación de reportes.
  * *Atribuciones:* Monitorear tickets, cambiar estados de atención (Pendiente -> En Proceso -> Terminado), ingresar las notas de resolución, copiar plantillas para Service Now y exportar la base de datos consolidada a Excel.

### 7.2. El Flujo de Trabajo Automatizado
La secuencia que sigue una atención técnica en la oficina regional de soporte se define a continuación:

```mermaid
sequenceDiagram
    actor Usuario as Colaborador (QR)
    actor Tecnico as Técnico DSI (Dashboard)
    participant Server as Servidor Local (API)
    database DB as Base de Datos (SQLite)

    Usuario->>Server: Ingresa NE en Portal QR
    Server->>DB: Busca información del Usuario
    DB-->>Server: Retorna registro de usuario
    Server-->>Usuario: Muestra datos autocompletados
    Usuario->>Server: Selecciona Motivo y Confirma Registro
    Server->>DB: Registra Ticket (Estatus: PENDIENTE) y actualiza Usuario
    DB-->>Server: Confirmación
    Server-->>Tecnico: Refresca lista Kanban (Ticket en PENDIENTE)
    
    Note over Tecnico, Usuario: El Colaborador es recibido en ventanilla
    
    Tecnico->>Server: Selecciona "Iniciar Atención"
    Server->>DB: Actualiza Estatus Ticket a "EN PROCESO"
    
    Note over Tecnico, Usuario: El Técnico realiza la reparación o configuración física
    
    Tecnico->>Server: Llena Notas DSI, Atendido Por y pulsa "Marcar Terminado"
    Server->>DB: Guarda Notas y cambia Estatus Ticket a "TERMINADO"
    DB-->>Server: Confirmación
    Server-->>Tecnico: Muestra Ticket en columna TERMINADOS con opción de Copiar
    Tecnico->>Server: Presiona "Copiar Plantilla"
    Server-->>Tecnico: Retorna plantilla formateada en el portapapeles
    Tecnico->>Tecnico: Pega la plantilla (Ctrl+V) en Service Now para cerrar el ticket oficial
```

---

## 8. Requerimientos de Infraestructura y Compatibilidad
Para la puesta en marcha local o intranet de la plataforma, se definen los siguientes componentes técnicos:
* **Servidor de Aplicación (Backend):**
  * *Alternativas:* Ejecutable en Node.js (con Express y `sqlite3`) o Python 3.10+ (con Flask, `pandas` y `openpyxl`).
  * *Persistencia:* Base de datos relacional SQLite (`dsi_database.db` o `dsi_database.sqlite`).
* **Interfaz de Cliente (Frontend):**
  * Desarrollado en **React** con empaquetador **Vite** para una carga ultra rápida de la interfaz.
  * Diseño visual responsivo y estilizado mediante **TailwindCSS** y tipografías sans-serif modernas.
  * Iconografía interactiva cargada mediante **Lucide React**.
* **Compatibilidad de Navegadores:** Al estar basada en estándares modernos de HTML5, CSS3 y Vanilla JavaScript, la plataforma es 100% compatible con Google Chrome, Microsoft Edge, Safari y navegadores web móviles (iOS/Android), sin necesidad de instalar agentes de software adicionales en el cliente.

---

## 9. Estado Actual de Entrega e Instrucciones de Despliegue

La solución se encuentra **100% desarrollada en código fuente** y lista para ser habilitada. Siga las siguientes instrucciones para arrancar los servidores en el entorno local u oficina:

### Paso A: Inicialización y Migración del Histórico (Opcional)
> [!NOTE]  
> La base de datos relacional (`dsi_database.db` y `dsi_database.sqlite`) **ya ha sido inicializada y poblada con el histórico normalizado** de tickets y usuarios. Por lo tanto, este paso no es obligatorio para iniciar la aplicación.
>
> Si en el futuro requieres restaurar o regenerar la base de datos desde el archivo de Excel original, puedes ejecutar:
> ```bash
> python normalize_data.py
> ```

> [!IMPORTANT]  
> **Credenciales de Acceso Administrativo (Login):**
> Al acceder al panel `/admin`, el sistema te solicitará iniciar sesión de seguridad. Las credenciales de acceso por defecto creadas por el sistema son:
> * **Usuario:** `dsiadmin`
> * **Contraseña:** `DsiRegional2026`
> 
> *Nota: Por motivos de seguridad, estas credenciales se almacenan encriptadas mediante hashes criptográficos en la tabla `Tecnicos` de la base de datos SQLite.*

### Paso B: Encender el Backend (Servidor API)
1. Navegue a la carpeta de backend en la terminal:
   ```bash
   cd dsi_support_app/backend
   ```
2. Si prefiere el servidor **Python (Flask)**:
   - Instale dependencias: `pip install flask flask-cors pandas openpyxl`
   - Inicie el servidor: `python dsi_support_app.py` (Se ejecutará en `http://localhost:5000`)
3. Si prefiere el servidor **Node.js (Express)**:
   - Instale dependencias: `npm install`
   - Inicie el servidor: `npm start` (Se ejecutará en `http://localhost:3000`)

### Paso C: Encender el Frontend (Interfaz de Usuario)
1. Abra una terminal en la carpeta de frontend:
   ```bash
   cd dsi_support_app/frontend
   ```
2. Instale los módulos necesarios:
   ```bash
   npm install
   ```
3. Inicie el servidor de desarrollo de Vite:
   ```bash
   npm run dev
   ```
4. El sistema le indicará la URL local (usualmente `http://localhost:5173`). Ingrese a esa dirección en su navegador para operar el sistema.
5. Para que otros dispositivos (como celulares mediante QR) accedan a la aplicación, reemplace `localhost` en la configuración por la dirección IP privada del servidor en la red de la oficina (ej. `http://192.168.1.100:5173`).
