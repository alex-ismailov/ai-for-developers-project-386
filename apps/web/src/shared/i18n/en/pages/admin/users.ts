export const users = {
  pageTitle: 'Users',
  errors: {
    forbidden: "You don't have access to this page",
    loadFailed: 'Failed to load users',
  },
  table: {
    searchPlaceholder: 'Search by name or email...',
    columns: {
      name: 'Name',
      email: 'Email',
      role: 'Role',
      status: 'Status',
      createdAt: 'Created At',
      updatedAt: 'Updated At',
      logins: 'Logins',
      actions: 'Actions',
    },
    roles: {
      admin: 'Admin',
      manager: 'Manager',
      user: 'User',
    },
    status: {
      verified: 'Verified',
      unverified: 'Unverified',
    },
    actions: {
      copyUserId: 'Copy user ID',
      viewUser: 'View user',
      editUser: 'Edit user',
    },
    aria: {
      openMenu: 'Open menu',
    },
  },
};
