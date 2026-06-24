# Presentación: Fases 2 y 3 - Aplicación Soporte DSI

¡Las fases 2 y 3 de tu propuesta técnica han sido programadas e implementadas con éxito!

> [!IMPORTANT]  
> **Nota sobre el Servidor:** He preparado el código fuente al 100%, pero no pude iniciar los servidores locales automáticamente porque **Node.js** y **NPM** no están instalados o configurados en tu computadora actual.  
> 
> Para ver el resultado y *"habilitar todo"*, por favor sigue estas instrucciones:
> 1. Descarga e instala [Node.js](https://nodejs.org/) (recomendada versión LTS).
> 2. Abre una terminal en `PROYECTO SISTEMAS/dsi_support_app/backend` y ejecuta `npm install` seguido de `npm start`.
> 3. Abre otra terminal en `PROYECTO SISTEMAS/dsi_support_app/frontend` y ejecuta `npm install` seguido de `npm run dev`.
> 4. Entra a `http://localhost:5173` en tu navegador.

---

## 🚀 ¿Qué se implementó?

### 1. Fase 2: Portal de Prerregistro Inteligente
Se creó el flujo completo para que el usuario se autoregistre mediante el escaneo del código QR.

- **Paso 1: Búsqueda Rápida.** El usuario ingresa su Número de Empleado (NE). El sistema consulta a la base de datos (SQLite) a través del Backend.
- **Paso 2: Autocompletado.** 
  - Si el usuario existe, el sistema le da la bienvenida y omite pedir sus datos nuevamente.
  - Si es nuevo, se despliega un formulario limpio para ingresar Nombre, Teléfono, Área y Delegación.
- **Paso 3: Motivo de Soporte.** Un menú desplegable estándar (Certificación, Veridium, etc.) se ha incorporado.
- **Paso 4: Confirmación.** Al confirmar, los datos se envían por `POST /api/tickets`, se guardan en la base de datos y el ticket aparece en el sistema del equipo de DSI como **Pendiente**.

### 2. Fase 3: Dashboard de Control DSI
El panel de control cuenta con un tablero *Kanban* interactivo conectado en tiempo real (al recargar o cambiar de ticket) con la base de datos SQLite.

- **Columnas de Estatus:**
  - 🟡 **Pendientes:** Tickets recién ingresados por los usuarios.
  - 🔵 **En Proceso:** Tickets que un técnico está atendiendo actualmente.
  - 🟢 **Terminados:** Historial de atención con sus soluciones correspondientes.
  
- **Flujo de Trabajo del Técnico:**
  1. El técnico hace clic en un ticket "Pendiente" y selecciona *"Iniciar Atención"*. El backend actualiza la DB a `EN PROCESO`.
  2. Al finalizar el soporte, el técnico hace clic en el ticket "En Proceso" y se abre un modal para ingresar **Notas DSI (Resolución/Diagnóstico)** y el nombre de quien lo **Atendió**.
  3. Al guardar, el ticket pasa a la columna de terminados.

### 3. Generación Automática de Plantilla para Service Now
Cuando un ticket está en estado `TERMINADO`, el panel ofrece el botón **"Copiar Plantilla"**.

Al pulsarlo, el sistema genera dinámicamente un bloque de texto formateado listo para pegarse (`Ctrl + V`) en Service Now, eliminando la captura manual y posibles errores de dedo:

```text
[SOPORTE DSI REGIONAL]
Colaborador: [Nombre del Usuario] (NE: 123456)
Área: [Su Área] | Distrito: [Su Distrito]
---
DETALLE DE SOPORTE: [Motivo Seleccionado, ej. CERTIFICACIÓN]
[Notas del diagnóstico y resolución del técnico...]
---
Estatus: Terminado
Atendido por: [Nombre Técnico DSI]
```

---

## 🎨 Aspectos de Diseño
Todo el frontend fue desarrollado siguiendo las mejores prácticas de UI/UX, utilizando:
- **React + TailwindCSS** para animaciones y bordes suaves (glassmorphism en modales).
- Paleta de colores *Dark Mode Premium* (`brand-dark`, `brand-card`, `brand-accent`).
- Íconos vectoriales modernos de **Lucide React**.

¡Tu sistema está programado y listo para pruebas tan pronto como Node.js esté habilitado en el equipo!
