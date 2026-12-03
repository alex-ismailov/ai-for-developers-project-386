export const createUser = {
  form: {
    title: 'Crear usuario',
    fields: {
      firstName: {
        label: 'Nombre',
        placeholder: 'Ingresa el nombre',
      },
      lastName: {
        label: 'Apellido',
        placeholder: 'Ingresa el apellido',
      },
      email: {
        label: 'Correo electrónico',
        placeholder: 'Ingresa el correo',
      },
      role: {
        label: 'Rol',
      },
      password: {
        label: 'Contraseña',
        placeholder: 'Ingresa la contraseña',
      },
      confirmPassword: {
        label: 'Confirmar contraseña',
        placeholder: 'Confirma la contraseña',
      },
    },
    buttons: {
      open: 'Crear usuario',
      cancel: 'Cancelar',
      submit: 'Guardar',
    },
    success: '{name} se creó correctamente',
    error: 'El usuario no se creó. Inténtalo de nuevo.',
    emailExists: 'Ya existe un usuario con este correo electrónico',
    forbidden: 'No tienes permiso para realizar esta acción.',
  },
};
