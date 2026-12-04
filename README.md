# NEXUS FITNESS

Landing page estática, responsive y en español para el gimnasio ficticio **Nexus Fitness**. Está construida con **HTML5, CSS3 y JavaScript puro**, sin frameworks, sin proceso de compilación y sin base de datos.

---

## Descripción del proyecto

Nexus Fitness es una página de aterrizaje (*landing page*) de una sola vista que presenta un gimnasio orientado al entrenamiento de alto rendimiento. El sitio reúne en una misma página la propuesta de valor del negocio, sus servicios y precios, una promoción anual, una galería de instalaciones, testimonios de ejemplo, datos de contacto, horarios y un formulario de inscripción.

El proyecto es completamente estático: no consume APIs ni envía información a un servidor. Toda la interacción (menú, animaciones, cuenta atrás, galería y validación del formulario) se ejecuta en el navegador con JavaScript nativo.

---

## Objetivo de la Landing Page

El objetivo principal es **convertir visitas en solicitudes de inscripción o contacto**, presentando de forma clara y atractiva el gimnasio y sus planes.

Los objetivos específicos son:

1. **Comunicar la identidad** de Nexus Fitness: entrenamiento exigente, comunidad y resultados.
2. **Presentar la oferta** de servicios con precios visibles y sin ambigüedad.
3. **Generar confianza** mediante beneficios diferenciales, instalaciones y testimonios.
4. **Destacar una promoción** con urgencia real (cuenta atrás hasta fin de mes).
5. **Reducir la fricción** hacia la conversión con un formulario validado y un botón directo de WhatsApp.
6. **Ofrecer una experiencia óptima en móvil**, ya que es el dispositivo más habitual para este tipo de negocio.

---

## Tecnologías utilizadas

| Tecnología | Uso en el proyecto |
|---|---|
| **HTML5** | Estructura semántica (`header`, `main`, `section`, `footer`), metadatos, formulario nativo, enlaces de anclaje y SVG en línea. |
| **CSS3** | Variables personalizadas, Flexbox, CSS Grid, media queries, transiciones, animaciones `@keyframes`, `backdrop-filter`, `scroll-behavior` y `aspect-ratio`. |
| **JavaScript (ES6+)** | Manipulación del DOM, `IntersectionObserver`, `requestAnimationFrame`, temporizadores, lightbox, menú móvil y validación del formulario. |
| **Google Fonts** | Tipografías **Montserrat** (títulos) y **Poppins** (textos). Se cargan por CDN; existe una pila de fuentes del sistema como respaldo. |
| **Unsplash** | Fotografías de demostración, descargadas y almacenadas localmente en `public/img/`. |
| **Git / GitHub** | Control de versiones. El repositorio incluye `.gitignore` y `.gitattributes` para normalizar finales de línea. |

**No se utilizan** frameworks (React, Vue, Bootstrap, Tailwind…), preprocesadores, gestores de paquetes, dependencias de npm, bases de datos ni servicios backend.

---

## Estructura de carpetas

```text
nexus/
├── .gitattributes              # Normalización de finales de línea (LF)
├── .gitignore                  # Archivos y carpetas excluidos del repositorio
├── README.md                   # Documentación del proyecto
└── public/                     # Raíz del sitio web
    ├── index.html              # Landing page completa
    ├── robots.txt              # Reglas básicas para buscadores
    ├── css/
    │   └── styles.css          # Estilos, diseño responsive y animaciones
    ├── js/
    │   └── script.js           # Interacciones y validación del formulario
    └── img/
        ├── .gitkeep            # Conserva la carpeta en Git
        ├── favicon.svg         # Icono del sitio (mancuerna sobre azul)
        ├── hero.jpg            # Imagen de fondo del hero
        ├── nosotros.jpg        # Imagen de la sección Nosotros
        ├── promo.jpg           # Fondo de la promoción
        ├── servicio-1.jpg      # Musculación & Fuerza
        ├── servicio-2.jpg      # Cardio & HIIT
        ├── servicio-3.jpg      # Cross Training
        ├── servicio-4.jpg      # Yoga & Movilidad
        ├── servicio-5.jpg      # Entrenamiento Personal
        ├── servicio-6.jpg      # Asesoría Nutricional
        ├── galeria-1.jpg       # Sala de pesas
        ├── galeria-2.jpg       # Zona funcional
        ├── galeria-3.jpg       # Clases grupales
        ├── galeria-4.jpg       # Zona de cardio
        ├── galeria-5.jpg       # Entrenamiento personal
        └── galeria-6.jpg       # Área de estiramiento
```

---

## Secciones de la página

| Sección | Ancla | Contenido |
|---|---|---|
| Header | — | Logotipo, navegación fija, CTA de inscripción y menú móvil. |
| Hero | `#inicio` | Título principal, descripción, botones de acción y estadísticas animadas. |
| Cinta animada | — | Banda azul con palabras clave en movimiento continuo. |
| Nosotros | `#nosotros` | Presentación del gimnasio, imagen, insignia de experiencia y ventajas. |
| Servicios | `#servicios` | Seis tarjetas con imagen, categoría, precio y enlace de reserva. |
| Beneficios | `#beneficios` | Tres razones diferenciales con iconos y numeración. |
| Promoción | `#promocion` | Plan anual con 30 % de descuento, ventajas y cuenta atrás. |
| Galería | `#galeria` | Seis fotografías ampliables mediante lightbox. |
| Testimonios | `#testimonios` | Tres opiniones ficticias identificadas como ejemplos. |
| Contacto | `#contacto` | Dirección, teléfono, correo, horarios y formulario de inscripción. |
| WhatsApp | — | Botón flotante con mensaje predefinido. |
| Footer | — | Marca, redes sociales, navegación, servicios y datos de contacto. |

### Servicios y precios mostrados

| Servicio | Precio |
|---|---|
| Musculación & Fuerza | $49 / mes |
| Cardio & HIIT | $39 / mes |
| Cross Training | $55 / mes |
| Yoga & Movilidad | $35 / mes |
| Entrenamiento Personal | $69 / mes |
| Asesoría Nutricional | $45 / mes |
| **Plan anual (promoción)** | **$349 / año** (antes $499, −30 %) |

---

## Funcionalidades

### Navegación y experiencia de usuario

- Header fijo que cambia a fondo sólido al superar los 40 px de scroll.
- Navegación por anclas con desplazamiento suave y compensación de la altura del header.
- Enlace de navegación activo según la sección visible; al llegar al final se activa **Contacto**.
- Menú móvil a pantalla completa con animación del icono hamburguesa.
- El menú móvil se cierra al pulsar un enlace, con la tecla `Escape`, al redimensionar a escritorio y bloquea el scroll del cuerpo mientras está abierto.
- Botón flotante de WhatsApp con animación de pulso y mensaje predefinido.

### Contenido dinámico

- **Contadores animados** en el hero (500+ socios, 25 entrenadores, 10+ años); el dato 24/7 es estático.
- **Animaciones de aparición** al hacer scroll con `IntersectionObserver`, con retardos escalonados en las cuadrículas.
- **Cinta animada** infinita con palabras clave.
- **Cuenta atrás de la promoción** calculada hasta el último día del mes en curso a las 23:59:59.
- **Galería con lightbox**: apertura con clic, navegación con flechas del teclado o botones, cierre con `Escape` o clic en el fondo, bloqueo del scroll y restauración del foco.
- Año del footer actualizado automáticamente.

### Formulario de inscripción

El formulario se valida en el cliente y muestra errores en línea. Reglas aplicadas:

| Campo | Validación |
|---|---|
| Nombre | Obligatorio, mínimo 3 caracteres; admite letras, espacios, apóstrofes, puntos y guiones. |
| Correo | Obligatorio y con formato de correo válido. |
| Teléfono | Obligatorio, entre 7 y 15 dígitos (admite espacios, `+`, `-` y paréntesis). |
| Servicio | Selección obligatoria. |
| Mensaje | Obligatorio, mínimo 10 caracteres. |
| Privacidad | Casilla obligatoria. |

Comportamiento adicional:

- Validación al salir del campo y al corregir un error.
- Envío bloqueado si hay errores; se enfoca el primer campo inválido.
- Simulación de envío de 1,1 segundos con botón deshabilitado.
- Mensaje de éxito, reinicio del formulario y limpieza de estados.
- **No hay backend**: los datos no se guardan ni se transmiten.

### Accesibilidad, rendimiento y SEO

- Enlace “Saltar al contenido”, etiquetas asociadas a todos los campos, `aria-expanded`, `aria-controls`, `aria-invalid` y regiones `aria-live`.
- Navegación completa por teclado y estilos `:focus-visible`.
- Imágenes con texto alternativo; fotografías inferiores con `loading="lazy"` y precarga de la imagen del hero.
- Soporte de `prefers-reduced-motion` y contenido visible si JavaScript no está disponible.
- HTML semántico con un solo `h1` y jerarquía de encabezados coherente.
- Metadatos: `description`, `theme-color`, Open Graph, favicon, `lang="es"` y `robots.txt`.
- Resultado verificado con Lighthouse: **100 en Accesibilidad** y **100 en Buenas Prácticas** (el análisis de `robots.txt` no es representativo al abrir el sitio con `file://`).

### Diseño responsive

Se adapta mediante media queries en cuatro puntos de ruptura:

| Ancho | Cambios principales |
|---|---|
| ≤ 1100 px | Menú móvil, servicios a 2 columnas, Nosotros y Contacto a 1 columna. |
| ≤ 900 px | Estadísticas a 2 columnas, beneficios y testimonios a 1 columna, galería a 2 columnas. |
| ≤ 768 px | Servicios a 1 columna, formulario a 1 columna, tipografía y espaciados reducidos. |
| ≤ 560 px | Botones a ancho completo, galería compacta, footer a 1 columna y WhatsApp reducido. |

---

## Instrucciones para ejecutar localmente

### Requisitos

- Un navegador moderno (Chrome, Edge, Firefox, Safari).
- Conexión a internet **solo** para cargar Montserrat y Poppins desde Google Fonts. Las imágenes son locales.
- Opcional: Node.js, Python o la extensión Live Server para servir el sitio con HTTP.

No es necesario ejecutar `npm install` ni ningún proceso de build: el proyecto no tiene dependencias.

### Opción A — Abrir el archivo directamente

Haz doble clic en:

```text
public/index.html
```

O ábrelo desde el navegador. Es la forma más rápida de verlo, aunque algunos navegadores aplican restricciones al protocolo `file://` y las fuentes externas requieren conexión.

### Opción B — Servidor local con Node.js

Desde la carpeta raíz `nexus/`:

```bash
npx serve public
```

Abre la URL que indique la consola (normalmente `http://localhost:3000`).

### Opción C — Servidor local con Python

```bash
python -m http.server 8000 --directory public
```

Abre `http://localhost:8000`.

### Opción D — Visual Studio Code

Instala la extensión **Live Server**, haz clic derecho sobre `public/index.html` y selecciona **Open with Live Server**.

> Servir el sitio por HTTP es la opción recomendada para comprobar el comportamiento real de `robots.txt`, las rutas y los metadatos.

### Verificación rápida

1. La página debe cargar con el hero a pantalla completa y el header transparente.
2. Al hacer scroll, el header se vuelve sólido y el enlace activo cambia.
3. En móvil, el botón hamburguesa debe abrir el menú a pantalla completa.
4. La galería debe abrir el lightbox y permitir navegar con las flechas.
5. El formulario debe marcar errores si se envía vacío y mostrar el mensaje de éxito con datos válidos.

---

## Diseño visual

### Paleta de colores

| Token | Color | Uso |
|---|---|---|
| `--black` | `#111111` | Fondo principal y color de marca. |
| `--black-deep` | `#0A0A0A` | Fondos alternos y footer. |
| `--surface` | `#181818` | Tarjetas, formulario y superficies elevadas. |
| `--blue` | `#2563EB` | Azul eléctrico de marca, botones y acentos. |
| `--blue-light` | `#3B82F6` | Enlaces, iconos y detalles sobre fondo oscuro. |
| `--blue-dark` | `#1D4ED8` | Estado hover de los botones principales. |
| `--white` | `#FFFFFF` | Títulos y texto de alto contraste. |
| `--gray` | `#808080` | Gris base de la identidad. |
| `--gray-text` | `#909090` | Texto secundario, ajustado para cumplir contraste AA. |
| `--gray-light` | `#B3B3B3` | Párrafos y textos de apoyo. |

El tema es oscuro, deportivo y de alto contraste, con el azul eléctrico reservado para acciones y acentos.

### Tipografía

- **Montserrat** (600–900): títulos, logotipo, cifras, precios y botones. Se usa en mayúsculas y con tracking ajustado para reforzar el carácter deportivo.
- **Poppins** (300–600): párrafos, etiquetas, formularios y navegación.
- Tamaños fluidos con `clamp()` en el hero y los títulos de sección.

### Composición y componentes

- Contenedor máximo de **1200 px** y espaciado vertical de sección de **120 px** (reducido en pantallas pequeñas).
- Hero a pantalla completa (`100svh`) con fotografía, degradado oscuro y estadísticas en la base.
- Tarjetas de servicio con imagen, precio flotante, categoría y enlace; elevación y zoom de imagen al pasar el cursor.
- Beneficios con numeración decorativa, iconos SVG y fondo con degradado azul sutil.
- Promoción con imagen de fondo, superposición azul y panel de cuenta atrás con efecto glass.
- Galería en cuadrícula con dos imágenes destacadas, superposición al hover y lightbox.
- Testimonios en tarjetas con cita, valoración y avatar generado con iniciales.
- Bordes redondeados de 8 px y 16 px, bordes translúcidos y sombras profundas.

### Movimiento

- Entrada escalonada de los elementos del hero.
- Cinta infinita con `@keyframes`.
- Aparición progresiva al hacer scroll, con retardos de 90 ms entre tarjetas.
- Contadores con aceleración *ease-out*.
- Transiciones suaves en botones, tarjetas, imágenes y enlaces.
- Animación de pulso en el botón de WhatsApp.
- Todas las animaciones se desactivan con `prefers-reduced-motion: reduce`.

### Imágenes

Las 15 fotografías están descargadas en `public/img/` para que el sitio no dependa de servicios externos de imágenes. La imagen del hero se precarga y el resto usa carga diferida.

---

## Personalización

- **Colores, tipografías y medidas:** variables `:root` al inicio de `public/css/styles.css`.
- **Textos, servicios, precios y secciones:** `public/index.html`.
- **Teléfono, correo y WhatsApp:** buscar `525512345678`, `hola@nexusfitness.com` y los enlaces `tel:`/`mailto:` en `index.html`.
- **Dirección y horarios:** sección `#contacto`.
- **Promoción y cuenta atrás:** contenido en `#promocion`; la fecha se calcula en `public/js/script.js`.
- **Fotografías:** reemplazar los archivos de `public/img/` manteniendo los nombres.
- **Formulario real:** sustituir la simulación de envío del evento `submit` en `script.js` por una petición a un backend o servicio de formularios.

---

## Notas y limitaciones

- Los **testimonios son ficticios** y están marcados visualmente como “Ejemplo”.
- El **formulario es demostrativo**: valida y simula el envío, pero no almacena ni transmite datos.
- Los datos de contacto, dirección, horarios, precios y número de WhatsApp son **contenido de ejemplo**; deben reemplazarse antes de un uso real.
- La cuenta atrás se reinicia al cargar la página tomando como límite el último día del mes en curso.
- Las tipografías se cargan desde Google Fonts; sin conexión se utilizan fuentes del sistema.
- Las fotografías son de Unsplash y se incluyen únicamente con fines de demostración.

---

## Créditos

- Fotografías: [Unsplash](https://unsplash.com).
- Tipografías: [Google Fonts](https://fonts.google.com) — Montserrat y Poppins.
- Diseño y desarrollo: proyecto **Nexus Fitness**.
