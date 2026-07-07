# Portafolio personal

Página personal de una sola vista (single-page) con menú hamburguesa y diseño responsive.
Hecha con **HTML, CSS y JavaScript** puro (sin frameworks).

## Estructura

```
portafolio/
├── index.html   # contenido y secciones
├── styles.css   # estilos + responsive + hamburguesa
├── script.js    # lógica del menú
└── README.md
```

## Qué editar

En `index.html`, reemplaza los textos placeholder:

- `Tu Nombre` → tu nombre real
- `TN` (logo) → tus iniciales
- Textos de **Sobre mí** y **Proyectos**
- Correo y links de **Contacto** (`tucorreo@ejemplo.com`, `tu-usuario`)

## Ver en local

Abre `index.html` con doble clic, o usa una extensión tipo *Live Server* en VS Code.

## Publicar en GitHub Pages

1. Crea un repositorio nuevo en GitHub (ej. `portafolio`).
2. Sube estos archivos:
   ```bash
   git init
   git add .
   git commit -m "Portafolio inicial"
   git branch -M main
   git remote add origin https://github.com/marcelomartinez/portafolio.git
   git push -u origin main
   ```
3. En GitHub: **Settings → Pages**.
4. En *Branch* elige `main` y carpeta `/root`. Guarda.
5. Espera ~1 min. Tu link será: `https://marcelomartinez.github.io/portafolio/`

Ese link es el que entregas.
