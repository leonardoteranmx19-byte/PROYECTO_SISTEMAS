# Propuesta de Automatización para Soporte DSI (Sistemas Regional)

Esta propuesta técnica y de diseño aborda la necesidad de optimizar y estructurar el registro de tickets de soporte técnico del personal de DSI, simplificando la captura de datos y automatizando la generación de bitácoras y plantillas listas para **Service Now**.

---

## 1. Análisis del Excel Existente

Tras realizar un análisis exhaustivo del archivo `Formato de reportes diarios.xlsx` (623 filas, 17 columnas), se identificaron problemas críticos de consistencia que explican por qué la base actual no está funcionando de manera óptima:

### Hallazgos Principales:
1. **Desplazamiento y Mezcla de Columnas:** 
   - Las columnas de hardware (`Serie`, `Modelo `, `Marca`, `Activo`) a menudo contienen datos incorrectos o intercambiados. Por ejemplo, en varios registros, la columna `Serie` contiene direcciones MAC (e.g. `7C214A9979F1`), `Modelo ` contiene códigos de distrito, `Marca` tiene números de serie y `Activo` tiene textos como "Formulario E".
2. **Columnas Huérfanas (`Unnamed: 12` a `Unnamed: 16`):**
   - Hay 376 registros en estas columnas adicionales. Contienen de manera desorganizada: direcciones de correo electrónico, descripciones de problemas (e.g. *"Problema con Pre certificado"*, *"Office no oficial"*), nombres de otros usuarios, teléfonos adicionales o estatus de formularios (*"Forms enviado"*, *"FE"*).
3. **Inconsistencia en Categorías (`Solicitud`):**
   - Existen duplicidades e inconsistencias por escritura libre. Por ejemplo: `VERIDIUM`, `VRD`, `VERI`, y `CONTRASEÑA Y VERIDIUM` se refieren al mismo tipo de soporte. `WIFI PAN`, `WIFI MTK` y `WIFI` están dispersos.
4. **Estados Ambiguos (`Estado`):**
   - La columna `Estado` debería indicar si el ticket está abierto o cerrado, pero contiene notas diagnósticas (e.g. *"REINICIO DE PLACA CON FORZADO DE ENERGIA"*, *"ANULACION DE GARANTIA POR PARTE DE DELL"*), nombres de técnicos (*"URIEL"*, *"ARMANDO"*), direcciones MAC, correos electrónicos y variaciones escritas (e.g. `EP`, `EP*`, `TERMINADO`, `TERMNADO`, `T`).

---

## 2. Propuesta de Estructura de Base de Datos (Relacional y Ordenada)

Para solucionar el desorden del Excel, proponemos separar la información en tres entidades lógicas relacionadas. Esto garantiza que la información no se duplique y se mantenga limpia:

```mermaid
erDiagram
    USUARIOS ||--o{ TICKETS : solicita
    EQUIPOS ||--o{ TICKETS : tiene
    PLANTILLAS ||--o{ TICKETS : aplica
    
    USUARIOS {
        string id_empleado PK "Número de Empleado (NE)"
        string nombre_completo
        string telefono_celular
        string area_puesto
        string delegacion_distrito
        timestamp fecha_registro
    }
    
    EQUIPOS {
        string serie PK "Número de Serie"
        string marca
        string modelo
        string activo "Número de Activo / Inventario"
        string mac_address
        string detalles_tecnicos "Especif. (e.g. RAM, SSD)"
    }
    
    TICKETS {
        int id_ticket PK "Auto-incremental"
        timestamp fecha
        string id_empleado FK "NE del Solicitante"
        string serie_equipo FK "Serie de la Computadora (opcional)"
        string solicitud_categoria "Categoría Normalizada"
        string estado "PENDIENTE / EN PROCESO / TERMINADO / CANCELADO"
        text comentarios_dsi "Notas de resolución de DSI"
        string atendido_por "Nombre del técnico DSI"
        string ticket_servicenow "ID del Ticket en Service Now"
        timestamp fecha_terminado
    }

    PLANTILLAS {
        string solicitud_categoria PK "Categoría de Solicitud"
        string titulo_plantilla
        text cuerpo_plantilla "Texto dinámico con variables"
    }
```

### Catálogos Estandarizados Sugeridos:

* **Categorías de Solicitud (`Solicitud`):**
  * `CERTIFICACIÓN / RECERTIFICACIÓN`
  * `VERIDIUM (Enrolamiento / Acceso)`
  * `DIAGNÓSTICO (Hardware / Software / Lentitud)`
  * `ACCESOS (OKTA / Cuentas Google / SAP / Windows / Correo)`
  * `CONECTIVIDAD (WIFI PAN / WIFI MTK / VPN)`
  * `SEGURIDAD (Carbon Black / Bloqueos)`
  * `HARDWARE (Garantías Lenovo-Dell / HDD / Cambios de equipo)`
  * `OTROS (Impresoras / Respaldos / Licencias)`

* **Delegaciones/Distritos (`Delegacion`):**
  * Aeropuerto, Chalco, Texcoco, Coacalco, Aragón, Huehuetoca, Constitución, Ecatepec, Los Reyes, Tecámac, Neza, Iztapalapa, Medianas, Regional NOT, etc.

---

## 3. Propuesta de Arquitectura y Enfoque Local

### ¿Cómo debería funcionar? (Local / Intranet)
Para evitar costos de servidores en la nube y asegurar rapidez, se propone una **Aplicación Web Local (Intranet)**. 

* **El Servidor Local:** Se puede correr en una computadora de la oficina de DSI (usando Node.js/Vite con una base de datos ligera y super rápida como **SQLite** o incluso **IndexedDB** si se prefiere 100% de ejecución en navegador).
* **Acceso Compartido (Intranet):** Cualquier dispositivo conectado a la red local u oficina de DSI podrá acceder a la aplicación web a través de la dirección IP de la máquina host (e.g. `http://192.168.1.50:3000`).
* **Acceso por QR:** Se puede imprimir un código QR físico en el mostrador de DSI que apunte a la **Liga de Prerregistro**.

---

## 4. Flujo del Sistema y Experiencia de Usuario

El flujo de trabajo automatizado se divide en dos portales web responsivos y modernos:

### Portal 1: El Prerregistro del Usuario (Liga de Prerregistro)
**Objetivo:** Eliminar la necesidad de que el personal de DSI capture manualmente los datos básicos del usuario.

1. **Escaneo de QR / Entrada al Link:** El usuario llega al módulo de DSI con su equipo y escanea el código QR desde su celular o laptop.
2. **Autoregistro Inteligente:**
   - Si es la **primera vez** que asiste: Llena un formulario limpio con:
     * Nombre Completo.
     * Número de Empleado (NE).
     * Teléfono Celular.
     * Área o Puesto.
     * Delegación o Distrito.
   - Si **ya se ha registrado anteriormente**, el sistema detecta su NE (o se lo autocompleta al escribirlo) y carga todos sus datos automáticamente en 1 segundo.
3. **Selección del Motivo:** El usuario selecciona en un menú desplegable estandarizado qué requiere (e.g. *Certificación, Veridium, WIFI, etc.*).
4. **Envío:** El sistema confirma el prerregistro y lo pone en la lista de espera DSI en estado **"Pendiente"**.

```mermaid
sequenceDiagram
    actor Usuario
    actor DSI as Técnico DSI
    participant DB as Servidor Local (SQLite)

    Usuario->>Usuario: Escanea QR / Entra a Liga Prerregistro
    Usuario->>DB: Envía NE, Nombre, Teléfono, Área, Delegación y Motivo
    DB-->>DSI: Notifica Nuevo Ticket (Estatus: PENDIENTE) en el Dashboard
    DSI->>DB: Cambia estatus a "EN PROCESO" al atender al usuario
    Note over DSI, Usuario: El técnico realiza el soporte/certificación físico
    DSI->>DB: Completa Notas DSI y cambia a "TERMINADO"
    DB-->>DSI: Genera Plantilla para Service Now (Auto-generada)
    DSI->>DSI: Copia Plantilla con 1 click
    DSI->>DSI: Pega y sube a Service Now
```

---

## 5. El Dashboard para el Personal de DSI (Panel de Control)

El personal de DSI tendrá un panel de control con un diseño visualmente premium (modo oscuro, HSL color-coded, animaciones fluidas) que agilizará su trabajo diario:

### Características Clave del Panel:

1. **Tablero Kanban / Lista de Espera Activa:**
   - **Pendientes:** Visualiza los tickets que los usuarios acaban de prerregistrar.
   - **En Proceso:** Tickets que están siendo atendidos en ese momento.
   - **Terminados:** Historial del día.
2. **Generador Dinámico de Plantillas (Service Now):**
   - Al marcar un ticket como **Terminado**, el sistema despliega una ventana con la plantilla de texto perfectamente redactada de acuerdo al tipo de ticket.
   - *Ejemplo práctico de Certificación:*
     ```text
     [CERTIFICACIÓN DSI REGIONAL]
     Colaborador: Alberto Avila Monterrubio (NE: 123456)
     Área: Lider de cobranza | Distrito: Los Reyes
     Contacto: 5512345678
     ---
     DETALLE DE SOPORTE:
     Se realiza la certificación del equipo Dell Latitude 5400 (Serie: 6RMJ593 / Activo: GS1450414).
     - Validación de credenciales y enrolamiento biométrico de Veridium: EXITOSO.
     - Pruebas de conectividad WIFI PAN: EXITOSO.
     - Registro y firma de Formulario de Entrega (FE): COMPLETADO.
     ---
     Estatus en Sistema Local: Terminado.
     Atendido por: [Nombre Técnico DSI]
     ```
   - Un botón de **"Copiar Plantilla"** copia todo este texto formateado al portapapeles del técnico para que solo tenga que presionar `Ctrl + V` en Service Now.
3. **Buscador Inteligente e Historial:**
   - Permite buscar por NE, Nombre, o Serie del equipo para ver qué soportes se le han hecho anteriormente a esa misma persona o equipo.
4. **Módulo de Limpieza e Importación del Historial (Excel):**
   - Una herramienta interna que permitirá importar el Excel "sucio" actual, pasando por un filtro inteligente donde el sistema ayude al técnico a corregir los datos mal acomodados (MACs en Serie, correos en Unnamed, etc.) para dejarlos grabados en la base de datos limpia de SQLite.
5. **Exportación Limpia:**
   - Un botón para exportar reportes en Excel verdaderamente limpios, ordenados y formateados profesionalmente en cualquier rango de fechas.

---

## 6. Ideas Innovadoras para Aportar Valor Extra

* **Alertas Visuales por Tipo de Ticket:** Clasificación cromática (e.g. Rojo para Diagnóstico crítico, Azul para Certificación, Morado para Veridium) para identificar de un vistazo las necesidades de la fila.
* **Autocompletado de Datos de Hardware por Historial:** Si el usuario viene a certificar el mismo equipo de la vez pasada, al ingresar su NE, el sistema jala automáticamente la Marca, Modelo, Serie y Activo del equipo registrado previamente para que el técnico no tenga que volver a copiarlos a mano, ahorrando preciados minutos.
* **Estadísticas Automáticas (KPIs DSI):** Un pequeño tablero gráfico en el panel DSI que muestre:
  - Total de tickets atendidos en la semana/mes.
  - Tiempos promedio de atención.
  - Tipos de soporte más frecuentes (ayuda a identificar fallas masivas en el distrito, por ejemplo, caídas constantes de WIFI o fallas comunes de Veridium).
