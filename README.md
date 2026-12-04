# NEXUS FITNESS

Landing page moderna, deportiva y responsive para el gimnasio **Nexus Fitness**, construida con **HTML5, CSS3 y JavaScript puro** (sin frameworks ni bases de datos).

## Identidad visual

| Elemento | Valor |
|---|---|
| Negro | `#111111` |
| Azul eléctrico | `#2563EB` |
| Blanco | `#FFFFFF` |
| Gris | `#808080` |
| Títulos | Montserrat |
| Textos | Poppins |

## Secciones

1. Header fijo con navegación y menú móvil.
2. Hero con fotografía, llamada a la acción y contadores animados.
3. Cinta animada decorativa.
4. Nosotros, con imagen y datos de experiencia.
5. Seis tarjetas de servicios con imagen y precio.
6. Tres beneficios diferenciales.
7. Promoción destacada con cuenta atrás hasta fin de mes.
8. Galería de seis fotografías con lightbox y navegación por teclado.
9. Tres testimonios ficticios identificados como ejemplos.
10. Contacto, horarios y formulario con validación en JavaScript.
11. Botón flotante de WhatsApp.
12. Footer completo.

## Funcionalidades JavaScript

- Menú móvil accesible (Escape, bloqueo de scroll, cierre al navegar).
- Header con fondo sólido al hacer scroll.
- Enlace de navegación activo según la sección visible.
- Animaciones de aparición con `IntersectionObserver` y retardos escalonados.
- Contadores animados de las estadísticas del hero.
- Cuenta atrás de la promoción.
- Galería con lightbox (clic, flechas y Escape).
- Validación del formulario en tiempo real: nombre, correo, teléfono, servicio, mensaje y privacidad.
- Simulación de envío con mensaje de éxito (no hay backend).
- Año del footer actualizado automáticamente.

## Estructura

```
nexus/
├── public/
│   ├── index.html          # Landing page completa
│   ├── robots.txt
│   ├── css/
│   │   └── styles.css      # Estilos, responsive y animaciones
│   ├── js/
│   │   └── script.js       # Interacciones y validación
│   └── img/
│       ├── favicon.svg
│       ├── hero.jpg
│       ├── nosotros.jpg
│       ├── promo.jpg
│       ├── servicio-1.jpg ... servicio-6.jpg
│       └── galeria-1.jpg ... galeria-6.jpg
├── README.md
└── .gitignore
```

## Cómo visualizar la página

### Opción 1: abrir el archivo directamente

Haz doble clic en `public/index.html` o ábrelo con tu navegador. Todos los recursos son locales (salvo las tipografías de Google Fonts, que necesitan conexión a internet).

### Opción 2: servidor local (recomendado)

Desde la carpeta raíz del proyecto, con cualquiera de estas herramientas:

```bash
# Si tienes Node.js
npx serve public

# Si tienes Python
python -m http.server 8000 --directory public
```

Luego abre `http://localhost:3000` o `http://localhost:8000` según corresponda.

También puedes usar la extensión **Live Server** de VS Code sobre `public/index.html`.

## Personalización rápida

- **Colores y tipografías:** variables al inicio de `public/css/styles.css` (`:root`).
- **Textos y precios:** directamente en `public/index.html`.
- **WhatsApp:** busca `wa.me/525512345678` en `index.html` y cambia el número.
- **Contacto y horarios:** sección `#contacto` de `index.html`.
- **Promoción:** el texto está en `#promocion`; la fecha límite se calcula en `script.js` (último día del mes).
- **Fotografías:** reemplaza los archivos de `public/img/` manteniendo los nombres.

## Notas

- Los testimonios son ficticios y están marcados como ejemplos.
- El formulario es demostrativo: valida los datos, pero no los envía a ningún servidor.
- Fotografías de [Unsplash](https://unsplash.com) con fines de demostración.
- Diseño verificado con Lighthouse: accesibilidad 100 y buenas prácticas 100 (el aviso de `robots.txt` solo aparece al abrir el archivo con `file://`; con un servidor local funciona correctamente).
