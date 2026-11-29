---
serie: publicar
orden: 1
titulo: Cómo publicar gratis tu aplicación web en Vercel
resumen: Del repositorio de GitHub a una dirección pública con el plan gratuito de Vercel, para enseñar tu aplicación y ver si merece la pena seguir.
minutos: 15
nivel: Principiante
---

Con Claude, ChatGPT o Gemini puedes crear pequeños scripts para automatizar tareas, aplicaciones de escritorio, extensiones para el navegador, aplicaciones móviles o aplicaciones web sin apenas saber programar. Pero si quieres que otras personas las usen, tendrás que publicarlas o distribuirlas de alguna manera.

En este artículo me centro en las aplicaciones web, las que necesitan un servidor para que cualquiera pueda abrirlas desde su navegador. Te propongo hacerlo con un servicio que tiene un plan gratuito de entrada, es muy sencillo de configurar y con el que puedes publicar incluso pidiéndoselo a un agente de IA.

Voy a seguir con el mismo ejemplo que en el tutorial de GitHub: "QuéComo", mi planificador semanal de comidas. Es una aplicación hecha con Astro que guarda los menús en una base de datos y que hoy está publicada en `quecomo-jet.vercel.app`.

## Antes de empezar

Necesitas dos cosas.

**Una aplicación que funcione en tu ordenador.** Pruébala en local hasta que haga lo que tiene que hacer. Piensa también en lo que cambia cuando la usen otras personas. Si cada uno tiene que ver solo sus datos, necesitarás inicio de sesión, gestión de usuarios y permisos. Si la aplicación guarda información, necesitarás una base de datos en la nube, porque los archivos de tu disco no viajan al servidor. Pídele a tu IA que revise estos puntos antes de publicar.

**El código en un repositorio de GitHub o GitLab.** Vercel publica lo que hay en el repositorio, no lo que hay en tu carpeta. Si todavía no lo tienes, en [este tutorial te explico qué es GitHub, cómo crear una cuenta y cómo subir tu proyecto](/tutoriales/git/subir-proyecto-a-github/).

## ¿Qué es Vercel?

Vercel es un servicio de alojamiento web pensado para publicar aplicaciones directamente desde su repositorio. Tú subes los cambios a GitHub y Vercel se encarga del resto: descarga el código, lo compila, lo publica y le pone una dirección con HTTPS. No tienes que contratar un servidor, instalar nada ni configurar un certificado.

Funciona muy bien con las herramientas que suelen elegir las IA cuando les pides una aplicación web: Next.js (que es de la propia Vercel), Astro, React con Vite, SvelteKit o Python con Flask o FastAPI. Si tu aplicación es un WordPress o un PHP con MySQL, este no es el sitio y te conviene un alojamiento tradicional.

El plan gratuito se llama **Hobby** y para probar una idea va más que sobrado. Incluye, cada mes, un millón de peticiones, 100 GB de transferencia y 4 horas de CPU para la parte que se ejecuta en el servidor. Una aplicación que usan tus amigos y tu familia no se acerca a esos números.

Ten en cuenta una condición: Hobby es para proyectos personales y sin ánimo de lucro. Cuando empieces a cobrar por tu aplicación, toca pasar al plan Pro, que cuesta 20 dólares al mes.

## Creando y configurando tu cuenta de Vercel

Para crear una cuenta en Vercel entra en [vercel.com/signup](https://vercel.com/signup). Te preguntará qué tipo de proyecto vas a hacer: elige el personal, que corresponde al plan Hobby, y escribe tu nombre. Después te ofrecerá registrarte con GitHub, GitLab, Bitbucket o con tu correo.

Elige **la misma cuenta donde tienes el repositorio**, normalmente GitHub. Así Vercel queda conectado desde el principio y te ahorras un paso al importar. Vercel te pedirá permiso para leer tus repositorios; puedes darle acceso a todos o solo a los que vayas a publicar.

Una vez creada tu cuenta puedes hacer algunos ajustes mínimos en **Settings → General**:

- **Team Name**: el nombre que se muestra en el panel. Yo he puesto "Galatar".
- **Team URL**: la dirección de tu panel, del tipo `vercel.com/galatar`.
- **Team Avatar**: una imagen para reconocer la cuenta. Es opcional.

No te entretengas mucho aquí. Lo importante viene ahora.

## Despliegue o deploy

Desplegar es llevar tu aplicación desde el repositorio a un servidor donde cualquiera pueda abrirla. En Vercel se hace una vez a mano y, a partir de ahí, se repite solo.

### Paso 1: importa el repositorio

En el panel pulsa **Create New → Project**, o entra directamente en [vercel.com/new](https://vercel.com/new). En el apartado **Import Git Repository** verás la lista de tus repositorios. Pulsa **Import** junto al que quieres publicar.

Si no aparece, despliega el menú con tu usuario y elige **Add GitHub Scope** o **Switch Git Provider** para darle acceso.

### Paso 2: revisa la configuración

Vercel te enseña una ficha con estos campos:

| Campo | Qué es | Qué hacer |
|---|---|---|
| **Vercel Team** | La cuenta donde se crea el proyecto | Déjalo como está |
| **Project Name** | El nombre del proyecto y de su dirección | Cámbialo si quieres otra dirección |
| **Root Directory** | La carpeta donde está la aplicación | Déjalo en `./` salvo que esté en una subcarpeta |
| **Application Preset** | La herramienta con la que está hecha | Vercel la detecta sola. Comprueba que acierta |
| **Build and Output Settings** | Cómo se compila | No lo toques si no sabes qué cambiar |
| **Environment Variables** | Claves y contraseñas | Lee el paso siguiente |

### Paso 3: añade las variables de entorno

En el tutorial de GitHub dejamos el archivo `.env` fuera del repositorio para no publicar claves. Eso significa que Vercel tampoco lo tiene, y tu aplicación no funcionará sin él.

Abre **Environment Variables** y copia cada línea de tu `.env`: el nombre a la izquierda y el valor a la derecha. También puedes pegar el archivo entero y Vercel separa las variables solo.

Si conectas la base de datos desde Vercel, muchas variables se crean automáticamente. QuéComo usa Turso, que instalé desde **Integrations**, y Vercel añadió por su cuenta `TURSO_DATABASE_URL` y `TURSO_AUTH_TOKEN`. En el apartado **Storage** tienes otras bases de datos con plan gratuito, como Neon o Supabase.

### Paso 4: pulsa Deploy

Pulsa **Deploy** y verás cómo Vercel descarga el código, instala las dependencias y compila. Tarda uno o dos minutos. Si todo va bien, aparece una captura de tu aplicación y un botón **Visit** para abrirla.

Desde ese momento tu proyecto tiene una página de resumen con todo lo importante: la dirección pública en **Domains**, el estado (**Ready** si está funcionando) y el último cambio que se ha publicado.

### A partir de ahora

Ya no tienes que volver a pulsar nada. Cada vez que hagas `git push` a la rama `main`, Vercel publica la nueva versión solo. Si lo subes a otra rama, crea una **vista previa** con su propia dirección para que la pruebes sin tocar la versión pública.

Y si una versión sale mal, en el resumen del proyecto tienes el botón **Instant Rollback**, que vuelve a la anterior en segundos.

> **Comparte la dirección corta.** Cada despliegue tiene una dirección larga del tipo `quecomo-ffta0iddj-galatar.vercel.app`, y Vercel las protege para que solo las veas tú. Si mandas una de esas, tus amigos se encontrarán una pantalla de inicio de sesión. La que debes compartir es la de **Domains**, en mi caso `quecomo-jet.vercel.app`.

## Si usas un agente de IA

Todo lo anterior también se puede hacer sin abrir el panel. Si trabajas con Claude Code, Codex u otro agente, pídele en lenguaje natural que despliegue tu proyecto en Vercel. Lo normal es que use la herramienta de terminal de Vercel, `vercel`, y te pida iniciar sesión la primera vez desde el navegador.

Aun así, te recomiendo hacer el primer despliegue a mano. Es la forma de entender qué está pasando, y cuando algo falle sabrás dónde mirar.

## ¿Dominio propio o prestado?

Vercel te ofrece dentro del plan gratuito la posibilidad de publicar tu aplicación con una dirección del tipo `mi-app.vercel.app`. Si el nombre ya está cogido, le añade una palabra, como me pasó con `quecomo-jet`. Puedes cambiarla por otra libre en **Settings → Domains** del proyecto.

Esta dirección es suficiente para empezar a compartir tu aplicación con tus primeros visitantes, ver qué acogida tiene y saber si es un proyecto con futuro. Incluso puede que alguien te proponga un nombre mejor que te entusiasme.

Cuando empieces a tener visitas de forma regular tendrá sentido comprar un dominio propio. Lo puedes hacer desde el mismo apartado **Domains**, con el botón **Buy**, o traer uno que ya tengas con **Add Existing**. En ese caso Vercel te dice qué registros tienes que añadir en la empresa donde lo compraste, y el certificado HTTPS se pone solo. Con el plan Pro, el primer dominio te sale gratis.

## Si algo falla

- **El despliegue sale en rojo (`Error`)**: pulsa sobre él y lee el registro de la compilación. Copia las últimas líneas y pégaselas a tu IA; suele ser una dependencia que falta o un error que en tu ordenador no salía.
- **La web carga pero no muestra datos**: casi siempre falta una variable de entorno. Revisa **Environment Variables** y, después de añadirla, vuelve a desplegar desde **Deployments → Redeploy**. Los cambios en las variables no se aplican a lo que ya estaba publicado.
- **Tu repositorio no aparece al importar**: Vercel no tiene permiso para verlo. Dáselo desde el menú de tu usuario en la pantalla de importación.
- **Tus amigos ven una pantalla de Vercel pidiendo iniciar sesión**: les has mandado la dirección larga de un despliegue. Mándales la de **Domains**.
- **Funciona en tu ordenador pero no en Vercel**: tu aplicación guarda datos en archivos locales. En Vercel eso no persiste; necesitas una base de datos en la nube.

Si tienes una aplicación esperando en tu disco, este fin de semana es buen momento para publicarla. Mándale el enlace a tres personas de confianza y pregúntales qué echan en falta. Sus respuestas te dirán mucho mejor que cualquier plan si merece la pena seguir.
