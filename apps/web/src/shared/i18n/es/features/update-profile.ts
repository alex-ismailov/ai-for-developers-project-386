export const updateProfile = {
  form: {
    title: 'Información Personal',
    fields: {
      firstName: {
        label: 'Nombre',
        placeholder: 'Ingresa tu nombre',
        hint: 'Así se muestra tu nombre en el perfil.',
      },
      lastName: {
        label: 'Apellido',
        placeholder: 'Ingresa tu apellido',
        hint: 'Se muestra junto con tu nombre.',
      },
      email: {
        label: 'Correo electrónico',
        placeholder: 'tu@correo.com',
        hint: 'Para iniciar sesión y avisos. No se puede editar aquí.',
      },
      birthdate: {
        label: 'Fecha de nacimiento',
        hint: 'Para personalización y normas de edad. No es pública por defecto.',
      },
      address1: {
        label: 'Línea de dirección 1',
        placeholder: 'Dirección',
        hint: 'Número y nombre de la calle.',
      },
      address2: {
        label: 'Línea de dirección 2',
        placeholder: 'Apto, suite, unidad (opcional)',
        hint: 'Apartamento, suite u otra línea adicional.',
      },
      city: {
        label: 'Ciudad',
        placeholder: 'Ciudad',
        hint: 'Ciudad o pueblo.',
      },
      state: {
        label: 'Estado',
        placeholder: 'Seleccionar estado',
        hint: 'Estado o distrito de EE. UU.',
      },
      zip: {
        label: 'Código postal',
        placeholder: '12345',
        hint: 'Código postal o ZIP+4.',
      },
      phoneNumber: {
        label: 'Número de teléfono',
        placeholder: '+1234567890',
        hint: 'Para avisos importantes. Incluye prefijo del país si aplica.',
      },
      bio: {
        label: 'Biografía',
        placeholder: 'Cuéntanos sobre ti...',
        hint: 'Breve presentación que puede mostrarse en tu perfil público.',
      },
    },
    submit: 'Guardar Perfil',
    cancel: 'Cancelar',
    success: 'Perfil actualizado correctamente',
    error: 'Error al actualizar el perfil',
  },
  account: {
    title: 'Configuración de Cuenta',
    description: 'Gestiona tus preferencias de cuenta y suscripción.',
    status: {
      label: 'Estado de Cuenta',
      description: 'Tu cuenta está actualmente activa',
      active: 'Activa',
    },
    subscription: {
      label: 'Plan de Suscripción',
      description: 'Plan Pro - $29/mes',
      button: 'Gestionar Suscripción',
    },
    visibility: {
      label: 'Visibilidad de Cuenta',
      description: 'Hacer visible tu perfil a otros usuarios',
    },
    dataExport: {
      label: 'Exportar Datos',
      description: 'Descarga una copia de tus datos',
      button: 'Exportar Datos',
    },
    dangerZone: {
      title: 'Zona Peligrosa',
      description: 'Acciones irreversibles y destructivas',
      deleteAccount: {
        label: 'Eliminar Cuenta',
        description: 'Eliminar permanentemente tu cuenta y todos los datos',
        button: 'Eliminar Cuenta',
      },
    },
  },
  security: {
    title: 'Configuración de Seguridad',
    description: 'Gestiona la seguridad y autenticación de tu cuenta.',
    password: {
      label: 'Contraseña',
      description: 'Última modificación hace 3 meses',
      button: 'Cambiar Contraseña',
    },
    twoFactor: {
      label: 'Autenticación de Dos Factores',
      description: 'Añade una capa extra de seguridad a tu cuenta',
      enabled: 'Habilitada',
      button: 'Configurar',
    },
    loginNotifications: {
      label: 'Notificaciones de Inicio de Sesión',
      description: 'Recibe notificaciones cuando alguien inicie sesión en tu cuenta',
    },
    activeSessions: {
      label: 'Sesiones Activas',
      description: 'Gestiona los dispositivos que han iniciado sesión en tu cuenta',
      button: 'Ver Sesiones',
    },
  },
  notifications: {
    title: 'Preferencias de Notificaciones',
    description: 'Elige qué notificaciones deseas recibir.',
    email: {
      label: 'Notificaciones por Correo',
      description: 'Recibir notificaciones por correo electrónico',
    },
    push: {
      label: 'Notificaciones Push',
      description: 'Recibir notificaciones push en tu navegador',
    },
    marketing: {
      label: 'Correos de Marketing',
      description: 'Recibir correos sobre nuevas funciones y actualizaciones',
    },
    weeklySummary: {
      label: 'Resumen Semanal',
      description: 'Recibe un resumen semanal de tu actividad',
    },
    securityAlerts: {
      label: 'Alertas de Seguridad',
      description: 'Notificaciones importantes de seguridad (siempre habilitadas)',
    },
  },
  avatar: {
    uploadButton: 'Subir avatar',
    uploading: 'Subiendo...',
    success: 'Avatar actualizado correctamente',
    error: 'Error al actualizar el perfil',
    validation: {
      invalidType: 'Tipo de archivo inválido. Por favor, sube una imagen (JPEG, PNG, GIF, WebP)',
      fileSizeExceeded: 'El tamaño del archivo excede el límite de {{maxSize}}MB',
      uploadFailed: 'Error al subir el avatar',
    },
  },
};
