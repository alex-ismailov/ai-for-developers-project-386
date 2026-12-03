export const account = {
  pageTitle: 'Cuenta',
  authMethods: {
    title: 'Métodos de inicio de sesión',
    description: 'Vincula cuentas sociales para iniciar sesión.',
    connected: 'Conectado',
    disconnected: 'No conectado',
    connect: 'Conectar',
    disconnect: 'Desconectar',
    providers: {
      google: {
        label: 'Google',
      },
      github: {
        label: 'GitHub',
      },
    },
  },
  email: {
    title: 'Correo electrónico',
    description: 'Tu dirección de correo y estado de verificación se administran a través de Auth0.',
    verified: 'Verificado',
    unverified: 'No verificado',
    unverifiedAlert: 'Verifica tu correo electrónico para proteger tu cuenta.',
    emailRowDescription: 'Serás redirigido a Auth0 para cambiar tu correo o reenviar la verificación.',
    changeEmail: 'Cambiar correo',
    resendVerification: 'Reenviar verificación',
    resendSuccess: 'Correo de verificación enviado.',
    alreadyVerified: 'Tu correo electrónico ya está verificado.',
    resendError: 'No se pudo enviar el correo de verificación.',
  },
  password: {
    title: 'Contraseña',
    description: 'Cambia o restablece la contraseña de tu cuenta.',
    configured: 'Contraseña configurada',
    changePassword: 'Cambiar contraseña',
    resetPassword: 'Enviar correo de restablecimiento',
  },
  dangerZone: {
    title: 'Zona de peligro',
    description: 'Acciones irreversibles y destructivas.',
    deleteAccount: {
      label: 'Eliminar cuenta',
      description: 'Elimina permanentemente tu cuenta y todos los datos asociados.',
      button: 'Eliminar cuenta',
    },
  },
  modals: {
    deleteAccount: {
      title: 'Eliminar cuenta',
      description: 'Esta acción es permanente. Escribe DELETE para confirmar.',
      confirmLabel: 'Confirmación',
      confirmPlaceholder: 'DELETE',
      cancel: 'Cancelar',
      submit: 'Eliminar mi cuenta',
      error: 'No se pudo eliminar tu cuenta. Inténtalo de nuevo.',
    },
  },
};
