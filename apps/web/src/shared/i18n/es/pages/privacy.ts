import type { privacy as privacyEn } from '../../en/pages/privacy';

export const privacy = {
  title: 'Política de privacidad',
  intro:
    'Esta página explica cómo Next FE App trata los datos personales cuando usas el sitio, incluido el inicio de sesión con Google a través de Auth0.',
  dataTitle: 'Datos que recibimos',
  dataBody:
    'Al iniciar sesión con Google, recibimos tu correo, nombre y foto de perfil (si está disponible), además de identificadores de Auth0 necesarios para la autenticación. También guardamos datos de sesión para mantenerte conectado.',
  useTitle: 'Cómo usamos los datos',
  useBody:
    'Usamos estos datos solo para crear y gestionar tu cuenta, mostrar tu perfil (incluido el avatar) y operar la aplicación. No vendemos tus datos personales.',
  contactTitle: 'Contacto',
  contactBody: 'Preguntas sobre esta política: alexander.is.dev@gmail.com',
} satisfies typeof privacyEn;
