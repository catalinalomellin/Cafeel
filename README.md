# Studio Login (Next.js + TypeScript + Tailwind + Firebase)

Proyecto de ejemplo con pantallas de **Landing**, **Login** y **Register**, integrado con **Firebase Auth** (Email/Password, Google y Facebook).

## Pasos para ejecutar (local)

1. Clona o descomprime el proyecto en tu máquina.
2. Copia `.env.example` a `.env.local` y completa las variables con la configuración de tu proyecto Firebase.
3. Asegúrate de haber habilitado en la consola Firebase Authentication:
   - Email/Password
   - Google provider (OAuth)
   - Facebook provider (OAuth) — para Facebook necesitas crear una Facebook App y configurar la URL de redirección en Firebase.
4. En la carpeta del proyecto:
   ```bash
   npm install
   npm run dev
   ```
5. Abre `http://localhost:3000`.

## Notas importantes sobre Facebook & Google
- Google generalmente funciona al añadir el dominio (http://localhost:3000) en la consola de Firebase.
- Facebook requiere que configures una App en Facebook for Developers. Dentro de Firebase Authentication > Sign-in method > Facebook, añade el App ID y App Secret y en Facebook agrega `http://localhost:3000/__/auth/handler` como URI de redirección.

## Reemplazar imágenes
Hay un placeholder en `public/calendar-illustration.png`. Reemplázala por la imagen que quieras.

## Estructura
- `app/` - App router de Next.js (routes)
- `components/` - Formularios y botones sociales
- `lib/firebaseClient.ts` - Inicialización del SDK de Firebase
- `public/` - Imágenes y logos

Si quieres que yo genere el ZIP listo para descargar, ya lo creé y lo puedes descargar desde el link proporcionado por el asistente.
