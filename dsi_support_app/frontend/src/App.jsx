import React, { useState, useEffect } from 'react';
import { ClipboardList, LayoutDashboard, Settings, UserPlus, Search, CheckCircle2, Copy } from 'lucide-react';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const SUPPORT_TEMPLATES = {
  "certificacion": {
    titulo: "Certificación del equipo",
    descripcion: "Usuario solicita la certificación del equipo",
    seguimiento: [
      "Se verifica el estado del sistema de la computadora",
      "Se verifica el estado de certificación en la página de certificaciones",
      "Se valida que le hace falta el proceso",
      "Se comenta a usuario que el tiempo de espera son aproximadamente 5 horas",
      "Se comienza la instalación de la imagen pre-certificada",
      "Se buscan actualizaciones de Windows y se completan",
      "Se buscan y actualizan controladores de la marca para evitar incompatibilidades",
      "Se instalan características de Windows",
      "Se configura Firewall de Windows",
      "Se verifica si tiene anteriores conexiones con AD para evitar errores",
      "Se agrega equipo junto con su Hostname a AD del dominio",
      "Se agrega a grupo administrativo TPADS",
      "Se instala el agente certificador de Altiris",
      "Se localiza equipo en Altiris Deployment Manager y se envían las Tareas correspondientes",
      "Se valida la instalación de las tareas en la página de certificaciones"
    ],
    conclusion: "Se entrega equipo certificado a usuario firmándolo con su Usuario y Contraseña de Red.",
    atiende: "Alberto Avila Monterrubio",
    localidad: "Torre Mitikah Oficinas"
  },
  "recertificacion": {
    titulo: "Recertificación del equipo",
    descripcion: "Usuario solicita la recertificación del equipo",
    seguimiento: [
      "Se verifica el estado del sistema de la computadora",
      "Se verifica el estado de certificación en la página de certificaciones",
      "Se valida el propósito de la recertificación",
      "Se comenta a usuario que el tiempo de espera son aproximadamente 5 horas",
      "Se comienza la instalación de la imagen pre-certificada",
      "Se buscan actualizaciones de Windows y se completan",
      "Se buscan y actualizan controladores de la marca para evitar incompatibilidades",
      "Se instalan características de Windows",
      "Se configura Firewall de Windows",
      "Se verifica si tiene anteriores conexiones con AD para evitar errores",
      "Se agrega equipo junto con su Hostname a AD del dominio",
      "Se agrega a grupo administrativo TPADS",
      "Se instala el agente certificador de Altiris",
      "Se localiza equipo en Altiris Deployment Manager y se envían las Tareas correspondientes",
      "Se valida la instalación de las tareas en la página de certificaciones"
    ],
    conclusion: "Se entrega equipo certificado a usuario firmándolo con su Usuario y Contraseña de Red",
    atiende: "Alberto Avila Monterrubio",
    localidad: "Torre Mitikah Oficinas"
  },
  "diagnostico": {
    titulo: "Diagnóstico de equipo (Hardware / Dictamen)",
    descripcion: "Usuario solicita Diagnostico de su equipo de cómputo",
    seguimiento: [
      "Se toman datos del usuario par anexarlos en el diagnostico",
      "Se comienza diagnostico",
      "Se inspecciona físicamente el equipo de cómputo y se hacen las anotaciones correspondientes a las condiciones del equipo",
      "Se realiza inspección de hardware dentro del sistema operativo y se hacen las anotaciones correspondientes en el dictamen",
      "Se toman fotografías del estado actual del equipo y su cargador",
      "Se envía correo electrónico a Administración con las evidencias y anotaciones correspondientes junto con el dictamen de diagnóstico"
    ],
    conclusion: "Se entrega equipo de cómputo junto con el dictamen de diagnóstico a usuario para que se haga entrega de este a Administración",
    atiende: "Alberto Avila Monterrubio",
    localidad: "Torre Mitikah Oficinas"
  },
  "wifi_mitikah": {
    titulo: "WIFI Torre Mitikah",
    descripcion: "Usuario solicita acceso a la red corporativa de Torre Mitikah",
    seguimiento: [
      "Se valida la certificación del equipo en la página de certificaciones",
      "Se obtiene la dirección MAC física de la tarjeta WIFI",
      "Se ingresa al portal administrativo del AP Máster",
      "Se ingresan los datos de la MAC",
      "Se ingresan los datos del usuario",
      "Se agrega a la lista de acceso y se coloca acceso en computadora"
    ],
    conclusion: "Se valida correcta conexión y navegación por portales corporativos correctamente",
    atiende: "Alberto Avila Monterrubio",
    localidad: "Torre Mitikah Oficinas"
  },
  "wifi_pantitlan": {
    titulo: "WIFI CDO Pantitlán",
    descripcion: "Usuario solicita acceso a la red corporativa de Pantitlán",
    seguimiento: [
      "Se valida la certificación del equipo en la página de certificaciones",
      "Se obtiene la dirección MAC física de la tarjeta WIFI",
      "Se pide apoyo remoto a la administración de red de Pantitlán",
      "Se Proporcionan los datos de usuario",
      "Se esperan indicaciones de la administración de red de Pantitlán",
      "Se agrega a la lista de acceso y se coloca acceso en computadora"
    ],
    conclusion: "Se valida correcta conexión y navegación por portales corporativos correctamente",
    atiende: "Alberto Avila Monterrubio",
    localidad: "Torre Mitikah Oficinas"
  },
  "vpn_chromebook": {
    titulo: "VPN Chromebook",
    descripcion: "Usuario solicita poder acceder a VPN de Forticlient en su Chromebook",
    seguimiento: [
      "Se realiza la instalación de Forticlient desde Google PlayStore",
      "Se configura Forticlient para conectarse con el servidor de Totalplay",
      "Se valida acceso con portal de autenticación de Grupo Salinas",
      "Se conecta correctamente a la VPN para acceder a portales corporativos"
    ],
    conclusion: "Se valida acceso a portales corporativos correctamente",
    atiende: "Alberto Avila Monterrubio",
    localidad: "Torre Mitikah Oficinas"
  },
  "licencia_m365": {
    titulo: "Licencia Microsoft 365 (Office)",
    descripcion: "Usuario solicita licencia de Microsoft 365 para acceder a la paquetería de Office",
    seguimiento: [
      "Se toman datos del usuario para poder generar solicitud con administrador de Microsoft 365",
      "Se envía correo con los datos del usuario para que se pueda validar la disponibilidad",
      "Se obtiene respuesta de licencia temporal, se espera confirmación de usuario",
      "Se aceptan los términos especificados y se nos envía la licencia para activar",
      "Se activa licencia en paquetería de usuario en la computadora correspondiente",
      "Se verifica las funcionalidades completas de la paquetería"
    ],
    conclusion: "Usuario puede editar y hacer uso de las funciones de la paquetería activada correctamente.",
    atiende: "Alberto Avila Monterrubio",
    localidad: "Torre Mitikah Oficinas"
  },
  "licencia_google": {
    titulo: "Licencia de Google / Chromebook",
    descripcion: "Usuario solicita licencia de Google para acceder a su Chromebook",
    seguimiento: [
      "Se toman datos del usuario para poder generar solicitud con administrador de Google para verificar disponibilidad inicial",
      "Se envía correo con los datos del usuario para que se pueda validar la disponibilidad",
      "Se obtiene respuesta de licencia de usuario, se espera accesos temporales",
      "Se nos envía códigos temporales para la activación",
      "Se activa licencia en computadora de usuario",
      "Se añaden métodos MFA con aplicación autenticadora de teléfono",
      "Se activa aplicación con QR",
      "Se activa verificación de dos pasos"
    ],
    conclusion: "Usuario logra acceder con su usuario a su Chromebook correctamente",
    atiende: "Alberto Avila Monterrubio",
    localidad: "Torre Mitikah Oficinas"
  },
  "configuracion_okta": {
    titulo: "Configuración de OKTA Verify",
    descripcion: "Usuario nos pide apoyo para la configuración de acceso por medio de Okta Verify",
    seguimiento: [
      "Se verifica en portal de autenticación de Grupo Salinas que sea necesario Okta",
      "Se instala aplicación de Okta Verify en el teléfono del usuario",
      "Se procede a iniciar sesión con la contraseña del usuario",
      "Se obtiene QR para vinculación",
      "Se configura aplicación de Okta y se escanea QR",
      "Se vincula aplicación con portal de Grupo salinas",
      "Se verifica acceso a portal de Aplicaciones"
    ],
    conclusion: "Se vincula aplicación de Okta Verify correctamente y se accede a las aplicaciones de usuario",
    atiende: "Alberto Avila Monterrubio",
    localidad: "Torre Mitikah Oficinas"
  },
  "verificacion_okta": {
    titulo: "Verificación / Error de OKTA Verify",
    descripcion: "Usuario pide nuestro apoyo para validar un error de verificación de Okta Verify",
    seguimiento: [
      "Se verifica que no se haya migrado a otro autenticador",
      "Se valida que usuario tenga su contraseña y sea correcta",
      "Se procede a verificar Okta",
      "Se copia código de sincronización de Okta",
      "Se nos redirige al portal de autenticación de Grupo Salinas y se inserta código temporal",
      "Se ingresa contraseña y se accede"
    ],
    conclusion: "Se logra reconfigurar aplicación de Okta Verify y se prueba accediendo a portal de aplicaciones correctamente.",
    atiende: "Alberto Avila Monterrubio",
    localidad: "Torre Mitikah Oficinas"
  },
  "cambio_okta": {
    titulo: "Cambio de dispositivo de OKTA Verify",
    descripcion: "Usuario solicita cambio de dispositivo para el autenticador de Okta Verify",
    seguimiento: [
      "Se verifica que el dispositivo tenga instalada la aplicación de Okta Verify",
      "Se ingresa a Okta por medio del anterior dispositivo",
      "Se entra en los ajustes de la cuenta",
      "Se localiza el área de verificadores",
      "Añadimos nuevo teléfono mediante contraseña y escaneo de QR",
      "Se añade perfil de sesión en el nuevo dispositivo",
      "Se prueba el acceso por medio del nuevo dispositivo",
      "Una vez probado el nuevo dispositivo, se desvincula la cuenta del anterior dispositivo."
    ],
    conclusion: "Se cambia de dispositivo correctamente, el usuario puede acceder a sus aplicaciones de forma correcta.",
    atiende: "Alberto Avila Monterrubio",
    localidad: "Torre Mitikah Oficinas"
  },
  "veridium_config": {
    titulo: "Enrolamiento a Veridium ID",
    descripcion: "Usuario nos pide apoyo para enrolarse a Veridium y poder acceder a sus portales",
    seguimiento: [
      "Se verifica en autenticación de Grupo Salinas que se necesite Veridium",
      "Se obtienen los datos de usuario para enviarlos a administradores de Veridium",
      "Se comienza proceso",
      "Se escanea QR y se espera autorización de administradores",
      "Se obtiene autorización y se sigue proceso",
      "Se recomienda a usuario ingresar código PIN de 6 dígitos fácil de recordar",
      "Se escanean dedos y rostro",
      "Se termina enrolamiento"
    ],
    conclusion: "Se valida que Veridium funcione correctamente, se accede a portal de aplicaciones correctamente.",
    atiende: "Alberto Avila Monterrubio",
    localidad: "Torre Mitikah Oficinas"
  },
  "veridium_cambio": {
    titulo: "Cambio de dispositivo de Veridium ID",
    descripcion: "Usuario nos pide apoyo para cambio de dispositivo de Veridium y poder acceder a sus portales en otro equipo",
    seguimiento: [
      "Se verifica en autenticación de Grupo Salinas que se necesite Veridium",
      "Se obtienen los datos de usuario para enviarlos a administradores de Veridium",
      "Se comienza proceso",
      "Se escanea QR y se espera autorización de administradores",
      "Se obtiene autorización y se sigue proceso",
      "Se recomienda a usuario ingresar código PIN de 6 dígitos fácil de recordar",
      "Se escanean dedos y rostro",
      "Se termina enrolamiento"
    ],
    conclusion: "Se valida que Veridium funcione correctamente, se accede a portal de aplicaciones correctamente.",
    atiende: "Alberto Avila Monterrubio",
    localidad: "Torre Mitikah Oficinas"
  },
  "cambio_authenticator_ms": {
    titulo: "Vinculación de Autenticador de Microsoft",
    descripcion: "Usuario nos pide apoyo para vincular el autenticador de Microsoft en su teléfono para poder acceder a su correo",
    seguimiento: [
      "Se instala la aplicación de Microsoft Authenticator",
      "Se ingresa a portal de Okta",
      "Se ingresa a portal de Autoservicio de Correo",
      "Se desvincula el anterior equipo vinculado",
      "Se ingresa a Outlook Web",
      "Se ingresan las credenciales de Grupo Salinas y contraseña",
      "Se procede con la vinculación junto con QR en la app",
      "Se vincula y confirma con código push"
    ],
    conclusion: "Se vincula correctamente aplicación de autenticación de Microsoft y usuario puede acceder a su correo electrónico",
    atiende: "Alberto Avila Monterrubio",
    localidad: "Torre Mitikah Oficinas"
  },
  "contrasena_correo": {
    titulo: "Restablecimiento de contraseña de correo",
    descripcion: "Usuario nos pide apoyo para reestablecer contraseña de correo electrónico",
    seguimiento: [
      "Se ingresa a portal de Okta",
      "Se ingresa a portal de Autoservicio de Correo",
      "Se cambia contraseña de correo por una segura",
      "Se ingresa a portal de correo electrónico",
      "Se ingresan las credenciales de Grupo Salinas y contraseña",
      "Se envía notificación push a teléfono celular",
      "Se aprueba la autorización en autenticador"
    ],
    conclusion: "Se reestablece correctamente la contraseña de correo electrónico y se logra ingresar correctamente a correo del usuario",
    atiende: "Alberto Avila Monterrubio",
    localidad: "Torre Mitikah Oficinas"
  },
  "contrasena_windows": {
    titulo: "Restablecimiento de contraseña de Windows",
    descripcion: "Usuario olvido la contraseña de acceso a su usuario de red de Windows.",
    seguimiento: [
      "Se accede a su portal de Okta",
      "Se accede al portal de Nuevo DataSec+",
      "Se ingresa a “Cambiar contraseñas”",
      "Se cambia la contraseña de Windows mediante la sección \"Red TPE\"",
      "Se reestablece contraseña",
      "Se introduce la contraseña en el inicio de sesión de Windows"
    ],
    conclusion: "Usuario logra recuperar acceso a su usuario de red, se accede correctamente",
    atiende: "Alberto Avila Monterrubio",
    localidad: "Torre Mitikah Oficinas"
  },
  "bloqueo_carbon_black": {
    titulo: "Desbloqueo de Carbon Black",
    descripcion: "Usuario solicita apoyo para quitar bloqueo de la ejecución de un programa por medio de Carbon Black",
    seguimiento: [
      "Se Revisa el programa que se necesita ejecutar",
      "Se valida con personal de DSI",
      "Esperamos atención correspondiente enviando evidencia del bloqueo",
      "Se nos indica reintentar en unos minutos",
      "Se reintenta ejecutar el programa después de unos minutos"
    ],
    conclusion: "Se logra volver a ejecutar el proceso bloqueado y el usuario puede trabajar con normalidad",
    atiende: "Alberto Avila Monterrubio",
    localidad: "Torre Mitikah Oficinas"
  },
  "instalacion_sap": {
    titulo: "Instalación de SAP GUI",
    descripcion: "Usuario nos pide apoyo para la instalación del programa SAP en su computadora",
    seguimiento: [
      "Se revisa la certificación del equipo en página de certificaciones",
      "Se transfiere archivo de instalación al escritorio de usuario",
      "Se extrae archivo de instalación",
      "Se ejecuta archivo de instalación y se espera a la finalización de este",
      "Una vez instalado se ejecuta SAP y se accede a la interfaz principal",
      "Se agrega conexión correspondiente a la utilizada por el usuario"
    ],
    conclusion: "Se valida el acceso a el portal del usuario y se termina proceso de verificación, se entrega maquina a usuario.",
    atiende: "Alberto Avila Monterrubio",
    localidad: "Torre Mitikah Oficinas"
  },
  "correo_movil_normal": {
    titulo: "Configuración de Correo en Celular (Normal)",
    descripcion: "Usuario solicita que se le configure el correo electrónico en su dispositivo móvil",
    seguimiento: [
      "Se verifica el estado del correo electrónico en “Portal de autoservicio de correo electrónico”",
      "Se instala aplicación de Outlook en el dispositivo móvil",
      "Se agrega la cuenta correspondiente a la aplicación de Outlook móvil",
      "Usuario ingresa su contraseña del correo electrónico",
      "Se envía notificación push de verificación de Microsoft Authenticator",
      "Se autentica y se configura el correo electrónico",
      "Se le comenta a usuario que posiblemente tarde en sincronizar las bandejas"
    ],
    conclusion: "Se instala y configura correctamente el correo electrónico en el telefono móvil del usuario.",
    atiende: "Alberto Avila Monterrubio",
    localidad: "Torre Mitikah Oficinas"
  },
  "correo_movil_intune": {
    titulo: "Configuración de Correo en Celular (Portal Empresa / Intune)",
    descripcion: "Usuario solicita que se le configure el correo electrónico en su dispositivo móvil",
    seguimiento: [
      "Se verifica el estado del correo electrónico en “Portal de autoservicio de correo electrónico”",
      "Se instala aplicación de Outlook en el dispositivo móvil",
      "Se agrega la cuenta correspondiente a la aplicación de Outlook móvil",
      "Usuario ingresa su contraseña del correo electrónico",
      "Se envía notificación push de verificación de Microsoft Authenticator",
      "Nos indica el sistema de Microsoft que necesitamos configurar un perfil de trabajo administrado",
      "Se instala Portal Empresa de Microsoft",
      "Se configura portal empresa con la misma cuenta del usuario",
      "Se enrola dispositivo con las políticas empresariales",
      "Se finaliza creación de perfil de trabajo",
      "Se accede a Outlook del perfil del Trabajo",
      "Se configura con la conexión de Intune"
    ],
    conclusion: "Se instala y configura correctamente el correo electrónico en el teléfono móvil del usuario por medio de Portal Empresa.",
    atiende: "Alberto Avila Monterrubio",
    localidad: "Torre Mitikah Oficinas"
  },
  "errores_kernel": {
    titulo: "Revisión de errores de Kernel (DESCONTINUADO)",
    descripcion: "Usuario nos pide apoyo con su equipo por lentitud y pantalla en negro sin respuesta del sistema",
    seguimiento: [
      "Se verifica el estado del sistema y valido que no responde",
      "Se procede con apagado forzado",
      "Se inicia sesión en cuenta de usuario y se valida uso común",
      "Se verifican actualizaciones y sistema dañado",
      "Se limpia disco con herramientas del sistema",
      "Se valida estado de certificación",
      "Sin réplica del problema se regresa equipo a usuario"
    ],
    conclusion: "Se entrega funcionando equipo a usuario y se le hace recomendación de documentar más situaciones en caso de volverlas a presentar.",
    atiende: "Alberto Avila Monterrubio",
    localidad: "Torre Mitikah Oficinas"
  },
  "principal": {
    titulo: "Soporte General (Otro motivo)",
    descripcion: "Describir el problema presentado por el usuario",
    seguimiento: [
      "Anotar los pasos que se necesitaron para atender la situación",
      "1.-",
      "2.-",
      "3.-"
    ],
    conclusion: "Concluir conforme el resultado de la atención",
    atiende: "Nombre del Ingeniero",
    localidad: "Torre Mitikah Oficinas"
  }
};

// Helper to find template key by category title
function findTemplateKeyByTitle(title) {
  if (!title) return "principal";
  const cleanTitle = title.toLowerCase().trim();
  for (const [key, value] of Object.entries(SUPPORT_TEMPLATES)) {
    if (value.titulo.toLowerCase().trim() === cleanTitle || key.toLowerCase().trim() === cleanTitle) {
      return key;
    }
  }
  for (const [key, value] of Object.entries(SUPPORT_TEMPLATES)) {
    if (cleanTitle.includes(value.titulo.toLowerCase().trim()) || value.titulo.toLowerCase().trim().includes(cleanTitle)) {
      return key;
    }
  }
  return "principal";
}

// Generate full text template
function generateNotesFromTemplate(templateKey, ticket, atendidoPor, localidad) {
  const t = SUPPORT_TEMPLATES[templateKey] || SUPPORT_TEMPLATES["principal"];
  
  const cleanAtiende = atendidoPor || t.atiende || "Alberto Avila Monterrubio";
  const cleanLocalidad = localidad || t.localidad || "Torre Mitikah Oficinas";
  const validTo = `${ticket.nombre_completo || ''} (${ticket.id_empleado || ''})`;
  
  const now = new Date();
  const day = String(now.getDate()).padStart(2, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const year = now.getFullYear();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const formattedDate = `${day}/${month}/${year} ${hours}:${minutes}`;

  const stepsText = t.seguimiento.map((step, idx) => {
    if (/^\d+\.-/.test(step)) {
      return step;
    }
    return `${idx + 1}.- ${step}`;
  }).join('\n');

  return `Descripción:${t.descripcion}\nSeguimiento:\n${stepsText}\nConclusión:${t.conclusion}\nAtiende: ${cleanAtiende}\nLocalidad: ${cleanLocalidad}\nValidó: ${validTo}\nFecha: ${formattedDate}`;
}

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [tickets, setTickets] = useState([]);
  
  // Preregister state
  const [ne, setNe] = useState('');
  const [userData, setUserData] = useState(null);
  const [formData, setFormData] = useState({
    nombre_completo: '', telefono_celular: '', area_puesto: '', delegacion_distrito: '', solicitud_categoria: ''
  });
  const [preregisterStep, setPreregisterStep] = useState(1);
  const [successMsg, setSuccessMsg] = useState('');

  // Dashboard modal state
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [notasDsi, setNotasDsi] = useState('');
  const [atendidoPor, setAtendidoPor] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('principal');
  const [localidad, setLocalidad] = useState('Torre Mitikah Oficinas');

  useEffect(() => {
    if (activeTab === 'dashboard') {
      fetchTickets();
    }
  }, [activeTab]);

  const fetchTickets = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/tickets`);
      if (res.ok) {
        const data = await res.json();
        setTickets(data);
      }
    } catch (e) {
      console.error("Error fetching tickets:", e);
    }
  };

  const handleSearchNE = async () => {
    if (!ne) return;
    try {
      const res = await fetch(`${API_BASE_URL}/users/${ne}`);
      const data = await res.json();
      if (data && data.nombre_completo) {
        setUserData(data);
        setFormData({ ...formData, ...data });
      } else {
        setUserData(null);
      }
      setPreregisterStep(2);
    } catch (e) {
      console.error(e);
      setPreregisterStep(2);
    }
  };

  const handlePreregisterSubmit = async () => {
    try {
      const payload = {
        id_empleado: ne,
        ...formData
      };
      const res = await fetch(`${API_BASE_URL}/tickets`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        setSuccessMsg('¡Registro exitoso! Tu ticket está en Pendientes.');
        setPreregisterStep(3);
        setNe('');
        setUserData(null);
        setFormData({ nombre_completo: '', telefono_celular: '', area_puesto: '', delegacion_distrito: '', solicitud_categoria: '' });
        setTimeout(() => {
          setSuccessMsg('');
          setPreregisterStep(1);
        }, 3000);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleOpenTicket = (ticket) => {
    setSelectedTicket(ticket);
    if (ticket.estado === 'EN PROCESO') {
      const savedName = localStorage.getItem('dsi_tecnico_nombre') || '';
      setAtendidoPor(savedName);
      setLocalidad('Torre Mitikah Oficinas');
      
      const tKey = findTemplateKeyByTitle(ticket.solicitud_categoria);
      setSelectedTemplate(tKey);
      
      if (!ticket.notas_dsi || ticket.notas_dsi.trim() === '') {
        const notes = generateNotesFromTemplate(tKey, ticket, savedName, 'Torre Mitikah Oficinas');
        setNotasDsi(notes);
      } else {
        setNotasDsi(ticket.notas_dsi);
      }
    }
  };

  const updateTemplateNotes = (tKey, name, loc, ticket) => {
    const notes = generateNotesFromTemplate(tKey, ticket, name, loc);
    setNotasDsi(notes);
  };

  const updateTicketStatus = async (id, newStatus) => {
    try {
      const res = await fetch(`${API_BASE_URL}/tickets/${id}/status`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          estado: newStatus, 
          notas_dsi: notasDsi, 
          atendido_por: atendidoPor 
        })
      });
      if (res.ok) {
        setSelectedTicket(null);
        setNotasDsi('');
        setAtendidoPor('');
        fetchTickets();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const copyTemplate = (ticket) => {
    const template = `[SOPORTE DSI REGIONAL]
Colaborador: ${ticket.nombre_completo} (NE: ${ticket.id_empleado})
Área: ${ticket.area_puesto || 'N/A'} | Distrito: ${ticket.delegacion_distrito || 'N/A'}
Contacto: ${ticket.telefono_celular || 'N/A'} | Correo: ${ticket.correo_electronico || 'N/A'}
---
DETALLE DE SOPORTE: ${ticket.solicitud_categoria}
${ticket.notas_dsi || 'Atención completada exitosamente.'}
---
Estatus: Terminado
Atendido por: ${ticket.atendido_por || 'Soporte DSI'}`;
    navigator.clipboard.writeText(template);
    alert('Plantilla copiada al portapapeles');
  };

  const renderTickets = (status) => {
    const filtered = tickets.filter(t => t.estado === status);
    if (filtered.length === 0) return <div className="text-sm text-slate-500 italic mt-2">No hay tickets {status.toLowerCase()}.</div>;
    return (
      <div className="space-y-3 mt-4">
        {filtered.map(t => (
          <div key={t.id_ticket} onClick={() => handleOpenTicket(t)} className="bg-slate-800 p-3 rounded-lg cursor-pointer hover:bg-slate-700 transition border border-slate-700">
            <div className="flex justify-between">
              <span className="font-semibold text-white text-sm">{t.nombre_completo}</span>
              <span className="text-xs text-slate-400">#{t.id_ticket}</span>
            </div>
            <div className="text-xs text-brand-accent mt-1">{t.solicitud_categoria}</div>
            <div className="text-xs text-slate-500 mt-1">{new Date(t.fecha_registro).toLocaleTimeString()}</div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="flex h-screen overflow-hidden text-slate-200">
      {/* Sidebar */}
      <aside className="w-64 bg-brand-card flex flex-col border-r border-slate-700/50">
        <div className="h-16 flex items-center px-6 border-b border-slate-700/50">
          <h1 className="text-xl font-bold text-white tracking-wide">
            <span className="text-brand-accent">DSI</span> Support
          </h1>
        </div>
        
        <nav className="flex-1 py-4 px-3 space-y-1">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center px-3 py-2 rounded-lg transition-colors ${activeTab === 'dashboard' ? 'bg-brand-accent/10 text-brand-highlight' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}
          >
            <LayoutDashboard className="w-5 h-5 mr-3" />
            Dashboard
          </button>
          
          <button 
            onClick={() => { setActiveTab('preregister'); setPreregisterStep(1); }}
            className={`w-full flex items-center px-3 py-2 rounded-lg transition-colors ${activeTab === 'preregister' ? 'bg-brand-accent/10 text-brand-highlight' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'}`}
          >
            <UserPlus className="w-5 h-5 mr-3" />
            Prerregistro QR
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-brand-dark overflow-y-auto relative">
        <header className="h-16 bg-brand-card/50 backdrop-blur-md flex items-center px-8 border-b border-slate-700/50 sticky top-0 z-10">
          <h2 className="text-lg font-semibold text-white capitalize">
            {activeTab === 'preregister' ? 'Módulo de Prerregistro' : 'Panel de Control DSI'}
          </h2>
        </header>

        <div className="p-8">
          {activeTab === 'dashboard' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[calc(100vh-140px)]">
                <div className="bg-brand-card/40 rounded-xl border border-slate-700/50 p-4 flex flex-col">
                  <h3 className="font-medium text-slate-300 flex items-center border-b border-slate-700 pb-2">
                    <span className="w-2 h-2 rounded-full bg-yellow-500 mr-2"></span> Pendientes
                  </h3>
                  <div className="flex-1 overflow-y-auto">{renderTickets('PENDIENTE')}</div>
                </div>
                
                <div className="bg-brand-card/40 rounded-xl border border-slate-700/50 p-4 flex flex-col">
                  <h3 className="font-medium text-slate-300 flex items-center border-b border-slate-700 pb-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500 mr-2"></span> En Proceso
                  </h3>
                  <div className="flex-1 overflow-y-auto">{renderTickets('EN PROCESO')}</div>
                </div>

                <div className="bg-brand-card/40 rounded-xl border border-slate-700/50 p-4 flex flex-col">
                  <h3 className="font-medium text-slate-300 flex items-center border-b border-slate-700 pb-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2"></span> Terminados
                  </h3>
                  <div className="flex-1 overflow-y-auto">{renderTickets('TERMINADO')}</div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'preregister' && (
            <div className="max-w-md mx-auto bg-brand-card rounded-2xl border border-slate-700/50 p-8 shadow-xl mt-10">
              <div className="text-center mb-8">
                <div className="w-16 h-16 bg-brand-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <UserPlus className="w-8 h-8 text-brand-highlight" />
                </div>
                <h3 className="text-xl font-bold text-white">Registro de Visita</h3>
              </div>
              
              {preregisterStep === 1 && (
                <div className="space-y-4">
                  <label className="block text-sm font-medium text-slate-400">Número de Empleado (NE)</label>
                  <input type="text" value={ne} onChange={e => setNe(e.target.value)} className="w-full bg-brand-dark border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:border-brand-accent focus:outline-none" placeholder="Ej. 123456" />
                  <button onClick={handleSearchNE} className="w-full bg-brand-accent hover:bg-blue-600 text-white font-medium py-2.5 rounded-lg">Buscar / Continuar</button>
                </div>
              )}

              {preregisterStep === 2 && (
                <div className="space-y-4">
                  {userData ? (
                    <div className="p-3 bg-green-500/10 border border-green-500/20 rounded text-sm text-green-400 mb-4">
                      ¡Bienvenido de nuevo, {userData.nombre_completo}!
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <input type="text" placeholder="Nombre Completo" value={formData.nombre_completo} onChange={e=>setFormData({...formData, nombre_completo: e.target.value})} className="w-full bg-brand-dark border border-slate-700 rounded-lg px-3 py-2" />
                      <input type="text" placeholder="Teléfono" value={formData.telefono_celular} onChange={e=>setFormData({...formData, telefono_celular: e.target.value})} className="w-full bg-brand-dark border border-slate-700 rounded-lg px-3 py-2" />
                      <input type="text" placeholder="Área / Puesto" value={formData.area_puesto} onChange={e=>setFormData({...formData, area_puesto: e.target.value})} className="w-full bg-brand-dark border border-slate-700 rounded-lg px-3 py-2" />
                      <input type="text" placeholder="Delegación" value={formData.delegacion_distrito} onChange={e=>setFormData({...formData, delegacion_distrito: e.target.value})} className="w-full bg-brand-dark border border-slate-700 rounded-lg px-3 py-2" />
                    </div>
                  )}
                  <div className="pt-2">
                    <label className="block text-sm font-medium text-slate-400 mb-1">Motivo del Soporte</label>
                    <select value={formData.solicitud_categoria} onChange={e=>setFormData({...formData, solicitud_categoria: e.target.value})} className="w-full bg-brand-dark border border-slate-700 rounded-lg px-3 py-2 text-white">
                      <option value="">Seleccione un motivo...</option>
                      <option value="Certificación del equipo">Certificación del equipo</option>
                      <option value="Recertificación del equipo">Recertificación del equipo</option>
                      <option value="Diagnóstico de equipo (Hardware / Dictamen)">Diagnóstico de equipo (Hardware / Dictamen)</option>
                      <option value="WIFI Torre Mitikah">WIFI Torre Mitikah</option>
                      <option value="WIFI CDO Pantitlán">WIFI CDO Pantitlán</option>
                      <option value="VPN Chromebook">VPN Chromebook</option>
                      <option value="Licencia Microsoft 365 (Office)">Licencia Microsoft 365 (Office)</option>
                      <option value="Licencia de Google / Chromebook">Licencia de Google / Chromebook</option>
                      <option value="Configuración de OKTA Verify">Configuración de OKTA Verify</option>
                      <option value="Verificación / Error de OKTA Verify">Verificación / Error de OKTA Verify</option>
                      <option value="Cambio de dispositivo de OKTA Verify">Cambio de dispositivo de OKTA Verify</option>
                      <option value="Enrolamiento a Veridium ID">Enrolamiento a Veridium ID</option>
                      <option value="Cambio de dispositivo de Veridium ID">Cambio de dispositivo de Veridium ID</option>
                      <option value="Vinculación de Autenticador de Microsoft">Vinculación de Autenticador de Microsoft</option>
                      <option value="Restablecimiento de contraseña de correo">Restablecimiento de contraseña de correo</option>
                      <option value="Restablecimiento de contraseña de Windows">Restablecimiento de contraseña de Windows</option>
                      <option value="Desbloqueo de Carbon Black">Desbloqueo de Carbon Black</option>
                      <option value="Instalación de SAP GUI">Instalación de SAP GUI</option>
                      <option value="Configuración de Correo en Celular (Normal)">Configuración de Correo en Celular (Normal)</option>
                      <option value="Configuración de Correo en Celular (Portal Empresa / Intune)">Configuración de Correo en Celular (Portal Empresa / Intune)</option>
                      <option value="Revisión de errores de Kernel (DESCONTINUADO)">Revisión de errores de Kernel (DESCONTINUADO)</option>
                      <option value="Soporte General (Otro motivo)">Soporte General (Otro motivo)</option>
                    </select>
                  </div>
                  <button onClick={handlePreregisterSubmit} className="w-full bg-brand-accent hover:bg-blue-600 text-white font-medium py-2.5 rounded-lg mt-4">Confirmar Registro</button>
                </div>
              )}

              {preregisterStep === 3 && (
                <div className="text-center text-green-400">
                  <CheckCircle2 className="w-16 h-16 mx-auto mb-4" />
                  <p>{successMsg}</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Ticket Detail */}
        {selectedTicket && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
            <div className="bg-brand-card p-6 rounded-xl border border-slate-700 max-w-lg w-full">
              <h3 className="text-xl font-bold mb-4">Ticket #{selectedTicket.id_ticket}</h3>
              <p><strong>Usuario:</strong> {selectedTicket.nombre_completo}</p>
              <p><strong>NE:</strong> {selectedTicket.id_empleado}</p>
              <p><strong>Área:</strong> {selectedTicket.area_puesto || '—'}</p>
              <p><strong>Distrito:</strong> {selectedTicket.delegacion_distrito || '—'}</p>
              <p><strong>Teléfono:</strong> {selectedTicket.telefono_celular || '—'}</p>
              <p><strong>Correo:</strong> {selectedTicket.correo_electronico || '—'}</p>
              <p><strong>Motivo:</strong> {selectedTicket.solicitud_categoria}</p>
              <p><strong>Estado:</strong> {selectedTicket.estado}</p>
              
              {selectedTicket.estado === 'PENDIENTE' && (
                <button onClick={() => updateTicketStatus(selectedTicket.id_ticket, 'EN PROCESO')} className="mt-6 w-full bg-blue-600 py-2 rounded">Iniciar Atención</button>
              )}
              
              {selectedTicket.estado === 'EN PROCESO' && (
                <div className="mt-4 space-y-3">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Plantilla de Solución</label>
                      <select 
                        value={selectedTemplate} 
                        onChange={(e) => {
                          const val = e.target.value;
                          setSelectedTemplate(val);
                          updateTemplateNotes(val, atendidoPor, localidad, selectedTicket);
                        }} 
                        className="w-full bg-brand-dark border border-slate-700 rounded px-3 py-2 text-white text-xs"
                      >
                        {Object.entries(SUPPORT_TEMPLATES).map(([key, val]) => (
                          <option key={key} value={key}>{val.titulo}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-slate-400 mb-1">Localidad</label>
                      <input 
                        type="text" 
                        value={localidad} 
                        onChange={(e) => {
                          const val = e.target.value;
                          setLocalidad(val);
                          updateTemplateNotes(selectedTemplate, atendidoPor, val, selectedTicket);
                        }} 
                        className="w-full bg-brand-dark border border-slate-700 rounded px-3 py-2 text-white text-xs" 
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Atendido por</label>
                    <input 
                      type="text" 
                      placeholder="Tu Nombre" 
                      value={atendidoPor} 
                      onChange={(e) => {
                        const val = e.target.value;
                        setAtendidoPor(val);
                        if (val) {
                          localStorage.setItem('dsi_tecnico_nombre', val);
                        }
                        updateTemplateNotes(selectedTemplate, val, localidad, selectedTicket);
                      }} 
                      className="w-full bg-brand-dark border border-slate-700 rounded px-3 py-2 text-white text-sm" 
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-400 mb-1">Notas DSI (Diagnóstico/Resolución)</label>
                    <textarea 
                      placeholder="Notas DSI (Diagnóstico/Resolución)" 
                      value={notasDsi} 
                      onChange={e => setNotasDsi(e.target.value)} 
                      className="w-full bg-brand-dark border border-slate-700 rounded px-3 py-2 h-36 text-white text-sm scrollbar-thin" 
                    />
                  </div>
                  <button onClick={() => updateTicketStatus(selectedTicket.id_ticket, 'TERMINADO')} className="w-full bg-emerald-600 py-2 rounded font-semibold">Marcar Terminado</button>
                </div>
              )}

              {selectedTicket.estado === 'TERMINADO' && (
                <div className="mt-6">
                  <p className="text-sm text-slate-400 mb-2">Plantilla generada para Service Now:</p>
                  <button onClick={() => copyTemplate(selectedTicket)} className="flex items-center bg-slate-800 px-4 py-2 rounded hover:bg-slate-700">
                    <Copy className="w-4 h-4 mr-2" /> Copiar Plantilla
                  </button>
                </div>
              )}

              <button onClick={() => setSelectedTicket(null)} className="mt-4 text-sm text-slate-500 hover:text-white underline w-full text-center">Cerrar</button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;

