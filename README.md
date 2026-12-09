# B Focus X — App de reservas, WOD y portal de alumnos

Aplicación web de un solo archivo (`index.html`) para un box de CrossFit. Diseño oscuro con naranja `#f47b0b`, pensada para celular y navegador de escritorio.

> **Estado:** prototipo funcional. Sin configurar, los datos viven en el navegador. Con **Supabase** conectado (ver [Nube](#nube-supabase-paso-a-paso)), los WOD, reservas y cuentas se comparten entre todos los dispositivos. Leé [Limitaciones](#limitaciones) antes de usarla en producción.

## Cómo usarla

1. Descomprimí el zip y dejá **`index.html` junto a la carpeta `assets/`**.
2. Abrí `index.html` en cualquier navegador moderno (Chrome, Safari, Edge, Firefox).
3. Hace falta internet para cargar la tipografía Roboto (Google Fonts); sin conexión usa la del sistema.

No requiere instalación, build ni servidor. Si la publicás en un hosting (https), el navegador ofrece instalarla como app (incluye `manifest.webmanifest`, `sw.js` e íconos).

## Fondo e imágenes

El fondo de la app es **tu imagen con el logo**, usada sin modificar (`assets/fondo.jpg` es una copia exacta del archivo original):

- **Portada (splash, login, registro y acceso profes):** la imagen ocupa toda la pantalla como fondo, detrás de «TU BOX DE CROSSFIT» y del formulario, con el logo B / FOCUS / X en sus colores y tipografía originales. No se dibuja otro logo encima; abajo se funde con el negro para que se lea el formulario.
- **Pantallas internas:** el logo B / FOCUS / X (`assets/logo.png`) aparece arriba en la cabecera de todas las pantallas, sobre la franja de la misma imagen de fondo.

| Archivo | Uso |
|---|---|
| `assets/fondo.jpg` | Tu imagen de fondo con el logo, sin modificar |
| `assets/logo.png` | Logo recortado (cabecera pequeña del inicio) |
| `assets/hero.jpg` | Foto de la atleta en el inicio del alumno (recortada del mockup, baja resolución) |
| `assets/perfil.jpg` | Foto de perfil de la cuenta de ejemplo (recortada del mockup) |
| `assets/icon-192.png`, `icon-512.png` | Íconos de instalación |
| `assets/wod.jpg` | *(opcional)* cabecera de la pantalla WOD |

Para mejor calidad, reemplazá `hero.jpg` y `perfil.jpg` por las fotos originales con el mismo nombre.

> **Imágenes incluidas:** el `index.html` lleva el fondo, el logo y las fotos **incrustados**, así que los logos se ven en Android e iPhone aunque abras o subas solo ese archivo. La carpeta `assets/` queda como respaldo y para los íconos de instalación.

## Cuentas de prueba

| Rol | Cómo entra | Usuario |
|---|---|---|
| Profe 1 | **Acceso profes** | `Aracelli1` |
| Profe 2 | **Acceso profes** | `Nestor1` |
| Profe 3 | **Acceso profes** | `Aracelli2` |
| Profe 4 | **Acceso profes** | `Nestor2` |
| Alumna de ejemplo | Login de alumnos | `Fernanda Colcombet` / `alumno123` |

Cada profe tiene su propia contraseña inicial, entregada por separado (no se publica en este archivo). Cada uno puede cambiarla en su perfil. Se entra desde cualquier celular Android o iPhone abriendo el link de la app en el navegador; en iPhone (Safari → Compartir → *Agregar a pantalla de inicio*) y en Android (Chrome → ⋮ → *Instalar app*) se puede instalar como app.

**Cómo funcionan los accesos**

- **Alumnos:** se registran solo con **nombre o alias** y el botón **Entrar** (también con Enter). El alias debe ser único. Después entran con ese mismo nombre, sin contraseña. Si el profe o el propio alumno le puso una contraseña, la app la pide.
- **Profes:** entran por el botón **🛡️ Acceso profes** (portal aparte de los alumnos) con **usuario y contraseña**. Si intentan entrar por el login de alumnos, la app los redirige.
- Hay **cuatro administradores fijos** (los 4 profes). No se pueden crear, borrar ni renombrar desde la app, y nadie puede ascender a administrador.
- Si un profe olvida su contraseña, otro profe la restablece en *Admin → Gestionar Usuarios* (vuelve a su clave inicial hasta que la cambie en su perfil).

## Apartado de profes: armar las clases

Los profes tienen la barra **Panel · Cargar WOD · Muro · Clases · Admin**. El perfil y el cierre de sesión están en el botón ☰ de arriba a la izquierda.

**Muro de WODs (solo profes):** foro aparte de los alumnos donde se ve cada entrenamiento cargado, con quién lo cargó, cuándo, los horarios, la modalidad y los bloques. Tocá uno para abrirlo y usá **Cargar WOD de entrenamiento** para crear uno nuevo. Los alumnos no ven esta sección.

**Coach → Armar clases**
- Vista semanal con el avance de WOD publicados (por ejemplo `1 / 70`) y cada horario marcado como **Armar** o **WOD listo ✓** (🎁 si tiene ejercicio sorpresa).
- Tocar un horario abre el **planificador de WOD**; **Armar todo el día** carga el mismo entrenamiento en todos los horarios.
- Bloques: entrada en calor, mobility, fuerza, skill, conditioning, WOD y vuelta a la calma.
- **Agregar ejercicio de la biblioteca** con series, repeticiones, peso, tiempo, distancia, rondas y descanso.
- 12 modalidades (AMRAP, EMOM, For Time, Tabata, etc.), versiones RX y Scaled, notas del coach y video de referencia.
- Plantillas, duplicación a otra fecha y horario, y aplicación a todos los horarios de un día.
- Al publicar o cambiar un WOD, los alumnos inscriptos reciben un aviso.
- **Ejercicio sorpresa:** nombre, descripción, notas privadas y seguridad/escalado. El alumno solo ve la tarjeta *"🎁 Hay una sorpresa preparada para esta clase"*.

**Coach → panel de hoy:** clases propias del día, lista de inscriptos, asistencia, observaciones, resultados de cada alumno (🏆) y historial de **clases dictadas**.

**Desbloquear WOD por horario:** al cargar un WOD, la casilla **🔓 Desbloquear para los alumnos ahora** decide si queda visible. En **Cargar WOD** cada horario muestra un botón **🔒 Desbloquear / 🔓 Visible**, y arriba están **Desbloquear todo el día** y **Ocultar todo el día**. También se puede desde la pantalla de la clase (lista de inscriptos). Los WOD cargados antes de esta función quedan visibles.

**Bloquear a un alumno en particular:** en *Admin → Gestionar Usuarios* tocá el nombre del alumno para abrir su **perfil** y usá **🔒 Bloquear a este alumno** (o **🔓 Desbloquear**). En la lista también hay un acceso rápido por alumno y los botones **Desbloquear a todos / Bloquear a todos**. Con la nube conectada, un alumno bloqueado ni siquiera descarga los WOD.

**Admin:** usuarios (alta, suspensión, baja y quitar contraseña de alumnos), biblioteca con filtros (nivel, equipamiento, grupo muscular, movimiento) y ejercicios personalizados, horarios (activar o desactivar, profe, duración de 45 a 90 minutos, clase especial, duplicar semana), métricas y estadísticas con evolución de 4 semanas.

## Alumno

- Calendario lunes a viernes de 08:00 a 21:00 con profe, cupos y estado (cupos, últimos lugares, completo, cerrada, tu reserva).
- Reserva y cancelación hasta **15 minutos antes**. Cupo máximo de **13 personas por turno**. No se puede reservar dos veces el mismo horario ni una clase que ya cerró.
- **Lista de espera:** si se libera un lugar, se ofrece al siguiente con 10 minutos para confirmar; si no confirma, pasa al siguiente.
- **Visibilidad de los WOD controlada por los profes:** el alumno ve el WOD de una clase solo cuando el profe **desbloquea ese horario**. Mientras esté oculto ve «Por publicar» y no recibe avisos. Al desbloquear le llega un aviso. Un profe también puede **bloquear a un alumno en particular** y ese alumno no ve ningún WOD.
- WOD de las clases reservadas (si tiene el acceso habilitado), historial, marcas personales (PR), estadísticas y resultados cargados por el profe.
- Avisos dentro de la app: reserva, cancelación, lugar liberado, recordatorios (2 h y 30 min antes, configurables), WOD publicado, cambio de profe o de duración, clase cancelada por el box y apertura de nuevas semanas.
- Perfil editable con foto opcional (se achica automáticamente) y contraseña opcional.

## Nube (Supabase), paso a paso

Con la nube conectada, **el WOD que carga un profe aparece en la cuenta de los alumnos** que reservaron esa clase: en su Inicio (sección *Qué vas a entrenar*, con título, modalidad, bloques y la tarjeta 🎁 si hay sorpresa), en el calendario (marca *WOD ✓*) y como aviso. El ejercicio sorpresa nunca se descarga en el celular del alumno.

1. Creá una cuenta y un proyecto gratis en [supabase.com](https://supabase.com).
2. En el proyecto: **SQL Editor → New query**, pegá todo `supabase/schema.sql` y tocá **Run**.
3. En **Project Settings → API** copiá la *Project URL* y la clave *anon / publishable*.
4. Abrí `config.js`, pegá los dos valores entre las comillas y guardá.
5. Publicá la carpeta completa en un hosting (Netlify, Vercel, GitHub Pages o el de Supabase) y compartí el link con los alumnos. Todos los dispositivos usan la misma base.

En **Admin → Nube** se ve si está *Conectada ✓*. Las pantallas se actualizan solas cada 12 segundos. Si se corta internet, la app sigue funcionando en el dispositivo y sincroniza al volver. Si dos personas cambian cosas distintas a la vez (dos reservas, dos profes cargando WODs distintos), la app combina los cambios sin pisarlos.

> **Importante para iPhone y Android:** sin la nube configurada, cada celular guarda sus datos **solo en ese celular**. Los WOD que carga un profe no llegan a los alumnos y, en iPhone, Safari puede borrar los datos del sitio si no se usa durante una semana. Con la nube conectada (Google Sheets o Supabase) los WOD se guardan en un solo lugar y se ven en todos los dispositivos. En **Admin → Nube → Probar conexión** se verifica; y si falta configurarla, el Panel de profes muestra el aviso «⚠️ Nube sin configurar».

### Alternativa: Google Sheets (Apps Script)

Si preferís no usar Supabase, la base puede ser una planilla de Google:

1. Creá una planilla nueva en Google Sheets.
2. **Extensiones → Apps Script**, borrá lo que haya y pegá todo `google-script/Codigo.gs`. Opcional: poné una clave en `TOKEN`.
3. **Implementar → Nueva implementación → Aplicación web**. *Ejecutar como:* yo. *Quién tiene acceso:* cualquier persona. Autorizá los permisos y copiá la URL que termina en `/exec`.
4. En `config.js` pegá esa URL en `script` (y la clave en `token` si la usaste).
5. Publicá la carpeta en un hosting y compartí el link.

Cada sincronización tarda 1 a 3 segundos y Google limita las ejecuciones diarias: alcanza para un box chico o mediano. Si cambiás el código del script, tenés que crear una **nueva implementación** para que se aplique.

## Instalar como app / generar el APK

- **Sin APK (lo más simple):** abrí el link de la app en Chrome (Android) → ⋮ → **Instalar app**. En iPhone: Safari → Compartir → **Agregar a pantalla de inicio**. Queda con su ícono y se abre a pantalla completa.
- **Para tener un archivo APK:** publicá la app (GitHub Pages) con la carpeta `assets` incluida, entrá a [pwabuilder.com](https://www.pwabuilder.com), pegá el link, elegí **Android → Download** y bajá el paquete con el APK firmado. Es gratis. Para subirla a Google Play hace falta una cuenta de desarrollador de Google (pago único).
- El APK es una envoltura de la app web: se actualiza cuando actualizás los archivos publicados.

## Datos guardados

- Cuentas, reservas, WODs y avisos quedan guardados en el dispositivo: se puede cerrar y volver a entrar todas las veces que haga falta, también si se cierra el navegador.
- Se guarda doble (localStorage + copia en IndexedDB) y la app pide al navegador almacenamiento persistente. Si el navegador borra uno, se restaura desde el otro.
- **Admin → Copia de seguridad:** *Descargar copia* genera un archivo `.json` y *Restaurar* lo carga (sirve para pasar los datos a otro dispositivo o respaldarlos).

## Limitaciones

- **Seguridad de la nube:** la app usa la clave pública de Supabase y las reglas permiten leer y escribir esa tabla a quien tenga esa clave, y los profes y alumnos se identifican dentro de la app. Alguien con conocimientos técnicos podría leer datos (incluidas contraseñas en texto plano y el ejercicio sorpresa) llamando directo a la API. Para producción hay que pasar a Supabase Auth con reglas RLS por usuario.
- **Último cupo:** si dos alumnos reservan el último lugar en el mismo segundo desde dispositivos distintos, ambas reservas pueden quedar. Se resuelve con una función transaccional en la base.
- **Sin nube configurada, los datos viven en el navegador.** Si se usa «borrar datos del sitio» o se desinstala el navegador se pierden (hacé copias seguras). Cada dispositivo tiene su propia copia: las reservas de un alumno no se ven en el teléfono de otro, y borrar los datos del sitio borra todo. Para un box real hace falta un backend (Supabase o Firebase).
- **La seguridad no es real.** Los permisos, incluido el del ejercicio sorpresa, se aplican en el navegador y se pueden saltear con las herramientas del desarrollador. Las contraseñas se guardan en texto plano. Sirve para una demo, no para producción.
- **Cualquiera puede entrar como otro alumno** si conoce su alias, porque los alumnos no usan contraseña.
- **Los avisos solo funcionan con la app abierta.** No hay notificaciones push con la app cerrada; si el navegador lo permite, se muestran avisos del sistema mientras la app está abierta en segundo plano.
- **Cupos reales:** al iniciar todos los horarios tienen 13 lugares libres. En *Admin* hay un interruptor **Datos de ejemplo** que simula ocupación para ver los estados "últimos lugares" y "completo".
- **Clasificación de la biblioteca:** nivel, equipamiento, grupo muscular y movimiento se asignan automáticamente según el nombre del ejercicio. No hay filtro por duración estimada.
- **Sin app nativa:** funciona en el navegador y se puede instalar como app web; no hay builds para Google Play ni App Store.

## Próximos pasos recomendados

1. **Backend real:** Supabase (Postgres, autenticación, Row Level Security y Realtime) o Firebase, con reservas y permisos del ejercicio sorpresa validados en el servidor.
2. **Reservas transaccionales:** una función en base de datos para que dos personas no ocupen el último lugar a la vez.
3. **App nativa y push:** Expo (React Native) o Flutter, con notificaciones push reales.
4. **Autenticación segura:** contraseñas con hash, verificación de email o PIN para alumnos.

## Estructura

```
index.html             # toda la app (HTML, CSS y JavaScript)
config.js               # URL y clave de Supabase (pegar acá)
supabase/schema.sql     # tabla y reglas de la base (correr en Supabase)
google-script/Codigo.gs # alternativa: base en Google Sheets (pegar en Apps Script)
manifest.webmanifest   # instalación como app web
sw.js                  # funcionamiento sin conexión (solo en https)
assets/                # fondo, logo, fotos e íconos
README.md
```
