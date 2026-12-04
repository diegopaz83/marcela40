# Marcela 40

Sitio estático para GitHub Pages con Firebase para guardar los videos.

| Página | Enlace | Para quién |
|---|---|---|
| Invitación | `/` | La familia (Marcela la puede ver) |
| Grabar saludo | `/saludo/` | Amigos y familia. **Nunca a Marcela** |
| Pared de 40 globos | `/globos/` | Solo Diego y Marcela (entran con Google) |
| Panel | `/panel/` | Solo Diego: ver, ocultar y **borrar** saludos |

Todo lo que se cambia está en `config.js`.

## Probar sin Firebase

Con `modo: 'simulado'` en `config.js` todo funciona sin guardar nada. La cámara sí funciona de verdad.
Agrega `?fallo=1` a `/saludo/` para ver la pantalla de error.

## Paso 1 · Crear Firebase (15 min)

1. Entra a <https://console.firebase.google.com> → **Agregar proyecto** → nombre `marcela40` → sin Analytics.
2. **Compilación › Authentication** → Comenzar → **Google** → Habilitar → guardar.
   En **Configuración › Dominios autorizados** agrega `TU_USUARIO.github.io`.
3. **Compilación › Firestore Database** → Crear base de datos → ubicación `southamerica-east1` (o la que salga) → modo producción.
4. **Compilación › Storage** → Comenzar. Si pide activar el plan **Blaze** (pago por uso), actívalo:
   con 40 videos el costo es prácticamente cero. Pon una **alerta de presupuesto de USD 5** en Google Cloud › Facturación.
5. **Configuración del proyecto (⚙️) › General › Tus apps** → ícono `</>` (Web) → registra `marcela40`
   → copia el objeto `firebaseConfig` (apiKey, authDomain, projectId, storageBucket, appId) en `config.js › firebase`.
6. Cambia `modo: 'simulado'` por `modo: 'firebase'`.

## Paso 2 · Reglas de seguridad (5 min)

1. En `firestore.rules` y `storage.rules` reemplaza `CORREO_DE_DIEGO@gmail.com` y `CORREO_DE_MARCELA@gmail.com`.
2. Firestore › **Reglas** → pega `firestore.rules` → Publicar.
3. Storage › **Reglas** → pega `storage.rules` → Publicar.

Qué garantizan:
- Cualquiera con el enlace puede **subir** un video (solo video, máximo 60 MB) y no puede ver ni borrar nada.
- Solo Diego y Marcela ven los videos; Marcela solo ve los que están «En la pared».
- Solo Diego oculta y borra. Al borrar se descuenta del juego y del contador.

## Paso 3 · Publicar en GitHub Pages (5 min)

1. Crea un repositorio, por ejemplo `marcela40`, y sube todo el contenido de esta carpeta a la raíz.
2. Settings › Pages → Source: `Deploy from a branch` → `main` / `(root)` → Save.
3. Queda en `https://TU_USUARIO.github.io/marcela40/`.

## Paso 4 · Prueba completa antes de mandar el enlace

1. Desde un iPhone y un Android, abre `/saludo/` **desde un chat de WhatsApp**, elige apodo, graba y envía.
2. Abre `/panel/` → entra con tu Google → debe aparecer el saludo. Prueba ocultarlo y **borrarlo**.
3. Abre `/globos/` en una ventana de incógnito **sin** iniciar sesión: no debe mostrar ningún video.
4. Cuando todo funcione, borra los saludos de prueba desde el panel.

## Cuando tengas la hora y el lugar

En `config.js` llena `hora` y `mapa` (enlace de Google Maps). Sube el cambio. La invitación deja de decir «Por confirmar».
