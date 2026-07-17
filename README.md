# Un date especial 💕

Página romántica hecha con **Next.js** (React), lista para publicar en **Vercel**.

## Fases
1. **Mural de flores** que se abre al tocar 🌸
2. **¿Quieres salir conmigo?** — el "No" huye del mouse
3. **Planeador del date** en 3 islas (sábado → actividad → comida) → genera un mensaje para copiar
4. **Página secreta** con clave (fecha y hora, todo por selección) 🔒
5. **¿Quieres ser mi novia?** — el "No" huye; el "Sí" lanza confeti y lluvia de corazones 💞

> La clave de la página secreta está en `app/components/LockScreen.js` (constante `CLAVE`).

## Correr en local
```bash
npm install
npm run dev
```
Abre http://localhost:3000

## Publicar en Vercel
**Opción A — desde la web (más fácil):**
1. Sube esta carpeta a un repositorio de GitHub.
2. Entra a https://vercel.com → **Add New → Project** → importa el repo.
3. Vercel detecta Next.js automáticamente. Pulsa **Deploy**. ¡Listo!

**Opción B — con la CLI:**
```bash
npm i -g vercel
vercel
```

## Estructura
```
app/
  layout.js          Tipografías + metadatos
  globals.css        Estilos (glassmorphism, animaciones)
  page.js            Orquesta las fases
  components/        Cada fase en su propio componente
legacy/              Versión original en HTML/CSS/JS puro
```
