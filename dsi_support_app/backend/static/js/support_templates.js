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
