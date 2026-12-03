export const users = {
  pageTitle: 'Usuarios',
  errors: {
    forbidden: 'No tienes acceso a esta página',
    loadFailed: 'No se pudieron cargar los usuarios',
  },
  table: {
    searchPlaceholder: 'Buscar por nombre o correo...',
    columns: {
      name: 'Nombre',
      email: 'Correo electrónico',
      role: 'Rol',
      status: 'Estado',
      createdAt: 'Fecha de creación',
      updatedAt: 'Fecha de actualización',
      logins: 'Inicios de sesión',
      actions: 'Acciones',
    },
    roles: {
      admin: 'Admin',
      manager: 'Manager',
      user: 'Usuario',
    },
    status: {
      verified: 'Verificado',
      unverified: 'No verificado',
    },
    actions: {
      copyUserId: 'Copiar ID de usuario',
      viewUser: 'Ver usuario',
      editUser: 'Editar usuario',
    },
    aria: {
      openMenu: 'Abrir menú',
    },
  },
};
