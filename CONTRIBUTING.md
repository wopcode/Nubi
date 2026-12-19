# Cómo contribuir a Nubi

¡Gracias por querer ayudar! Nubi es un proyecto pequeño y abierto.

## Levantar el proyecto

```bash
npm install
npm run dev
```

Se abre en http://localhost:3000. No necesita claves ni variables de entorno.

## Antes de enviar cambios

1. Haz un fork y crea una rama desde `tony`.
2. Mantén los cambios pequeños y enfocados en una sola cosa.
3. Comprueba que todo pasa:

   ```bash
   npm run lint
   npm run build
   ```

4. Abre un pull request hacia `tony` explicando qué cambia y por qué.

## Estilo

- Textos de la interfaz en español.
- Componentes en `src/components`, lógica y utilidades en `src/lib`.
- Estilos con Tailwind; evita CSS suelto salvo para animaciones (`globals.css`).
- Cuida la accesibilidad: etiquetas en botones, contraste y foco visible.

## Reportar un problema o proponer una idea

Usa los [issues](../../issues) con la plantilla que corresponda.
