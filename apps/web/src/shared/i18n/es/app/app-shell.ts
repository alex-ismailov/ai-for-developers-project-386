import type { appShell as appShellEn } from '../../en/app/app-shell';

export const appShell = {
  appName: 'Next FE App',
  footerAuthor: 'Alexander Ismailov',
  privacy: 'Privacidad',
  navigation: {
    admin: 'Administración',
    shop: 'Tienda',
    dashboard: 'Panel',
    users: 'Usuarios',
    catalog: 'Catálogo',
    cart: 'Carrito',
    favorites: 'Favoritos',
    orders: 'Pedidos',
    myProfile: 'Mi Perfil',
    account: 'Cuenta',
    security: 'Seguridad',
    notifications: 'Notificaciones',
    settings: 'Configuración',
  } satisfies typeof appShellEn.navigation,
};
