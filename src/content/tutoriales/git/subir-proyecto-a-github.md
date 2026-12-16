---
titulo: Cómo subir un proyecto a GitHub desde Windows, Mac o Linux
date: 2026-11-28
dateLabel: 28 nov 2026
resumen: Cómo convertir una carpeta local en un repositorio de GitHub sin publicar por accidente contraseñas ni archivos innecesarios.
featured: false
tags:
  - repositorio
  - git
  - github
serie: git
orden: 2
minutos: 25
nivel: Principiante
---

Es muy habitual empezar un proyecto en una carpeta del ordenador y dejarlo ahí durante semanas. Mientras está solo en tu disco no tienes copia fuera de casa, no puedes volver a una versión anterior y no puedes seguir trabajando desde otro equipo. Esto es una mala práctica, por un lado, y por otro un obstáculo para desplegarlo en un servidor real.

Git es un sistema de control de versiones distribuido y gratuito que guarda el historial de cambios de tus archivos y código para que puedas volver atrás o trabajar en equipo sin pisar el trabajo de nadie.

En este tutorial voy a usar como ejemplo mi aplicación web "QuéComo", un planificador semanal de comidas. Es una aplicación hecha con Astro que tengo en una carpeta local y que parte de cero: sin git, sin archivo `.gitignore` y sin réplica en GitHub.

Si no tienes cuenta en [GitHub](https://github.com) deberías crear una antes de empezar.

Los pasos sirven para Windows, Mac y Linux.

> **Si usas Windows:** instala [Git para Windows](https://git-scm.com/downloads/win) y escribe los comandos en **Git Bash**, la terminal que viene incluida. Varios de los que verás aquí fallan en PowerShell y en el Símbolo del sistema. Para pegar en Git Bash usa el botón derecho o `Shift + Insert`.

Este es el recorrido completo. Los cinco primeros pasos ocurren en tu ordenador y nada sale de él hasta el sexto:

```mermaid
flowchart LR
    subgraph local["En tu ordenador"]
        direction TB
        P1["1. Mira qué hay<br/>ls -a"] --> P2["2. Crea el .gitignore"]
        P2 --> P3["3. Inicia el repositorio<br/>git init"]
        P3 --> P4["4. Prepara y revisa<br/>git add · git status"]
        P4 --> P5["5. Primera versión<br/>git commit"]
        P4 -.->|"si se cuela algo"| P2
    end
    subgraph nube["En GitHub"]
        direction TB
        P6["6. Crea el repositorio y sube<br/>gh repo create"] --> P7["7. Comprueba el resultado"]
    end
    local --> nube
    class P2 acento
    class P6 granate
```

## Antes de empezar

Necesitas una cuenta en [GitHub](https://github.com) y dos programas: `git`, que guarda el historial de tu proyecto, y `gh`, la herramienta de GitHub para la terminal. Comprueba si los tienes:

```bash
git --version
gh --version
```

Si te falta alguno, instálalo según tu sistema.

En Mac, con [Homebrew](https://brew.sh):

```bash
brew install git gh
```

En Windows, con `winget`:

```bash
winget install --id Git.Git
winget install --id GitHub.cli
```

Si todavía no tienes Git Bash, ejecuta estas dos órdenes en PowerShell. Al terminar, cierra la terminal, abre Git Bash y repite la comprobación. Una terminal que ya estaba abierta no encuentra los programas recién instalados.

En Linux depende de la distribución. En Ubuntu o Debian:

```bash
sudo apt install git gh
```

En Fedora:

```bash
sudo dnf install git gh
```

La versión de `gh` de tu distribución puede ser antigua o no estar disponible. En ese caso sigue las [instrucciones oficiales para Linux](https://github.com/cli/cli/blob/trunk/docs/install_linux.md).

Dile a git quién eres. Estos datos quedan grabados en cada cambio que guardes y, si el repositorio es público, cualquiera puede verlos. Para no exponer tu correo, usa la dirección `noreply` que GitHub te muestra en **Settings → Emails** al activar **Keep my email addresses private**.

```bash
git config --global user.name "Tu Nombre"
git config --global user.email "TU_DIRECCION@users.noreply.github.com"
```

Por último, conecta tu ordenador con tu cuenta:

```bash
gh auth login
```

Elige **GitHub.com**, protocolo **HTTPS**, acepta que git use esas credenciales y selecciona **Login with a web browser**.

> **Windows:** en algunas instalaciones de Git Bash las preguntas de `gh` no responden al teclado. Si te pasa, cancela con `Ctrl + C` y ejecuta `winpty gh auth login`, o haz este paso en PowerShell. Para copiar el código que te muestra, selecciónalo con el ratón y no pulses `Ctrl + C`, porque interrumpe el proceso.

## Paso 1: entra en la carpeta y mira qué hay

```bash
cd ~/dev/quecomo
ls -a
```

`~` es tu carpeta personal. En Windows, `~/dev/quecomo` equivale a `C:\Users\TuUsuario\dev\quecomo`. Si la ruta de tu proyecto tiene espacios, escríbela entre comillas y con barras `/`, por ejemplo `cd "/c/Users/TuUsuario/Mis proyectos/quecomo"`.

En QuéComo aparecen el código (`src/`, `public/`, `scripts/`, `migrations/`), los archivos de configuración y bastantes cosas que no deben salir de mi ordenador:

| Qué | Por qué no se sube |
|---|---|
| `node_modules/` | Son las dependencias. Se regeneran con `npm install` |
| `dist/`, `.astro/` | Se generan solos al compilar o al arrancar el proyecto |
| `.vercel/` | Configuración y compilados del despliegue |
| `.env` | **Contiene claves y contraseñas** |
| `.claude/`, `.gstack/`, `MEMORY/` | Datos locales de mis herramientas de IA |

En tu proyecto la lista será distinta. Revisa la carpeta con calma antes de seguir.

## Paso 2: crea el archivo `.gitignore`

El archivo `.gitignore` le dice a git qué debe ignorar. Créalo **antes** de guardar nada, porque lo que entra en el historial se queda en él aunque después borres el archivo. Esto incluye contraseñas u otros datos de acceso que nadie debería ver.

Este comando lo crea en la carpeta actual. Si ya tienes un `.gitignore`, no lo ejecutes, porque lo sobrescribe: ábrelo y añade las líneas que falten.

```bash
cat > .gitignore <<'EOF'
# Dependencias y compilados
node_modules/
dist/
.astro/
.vercel/

# Claves y contraseñas
.env
.env.*
!.env.example

# Archivos de mi ordenador y de mis herramientas
.DS_Store
Thumbs.db
desktop.ini
.claude/
.gstack/
MEMORY/
EOF
```

`<<'EOF'` y `EOF` marcan dónde empieza y acaba el texto del archivo. Si usas un editor, copia solo lo que hay entre ambas marcas.

`.DS_Store` lo crea Mac; `Thumbs.db` y `desktop.ini`, Windows. Puedes dejar los tres aunque uses un solo sistema.

> **Windows:** si prefieres crear el archivo con un editor, comprueba que se llama exactamente `.gitignore`. El Bloc de notas puede guardarlo como `.gitignore.txt`, y entonces git no le hace caso.

La línea `!.env.example` es una excepción. Ese archivo sí se sube, porque sirve para indicar qué variables necesita la aplicación. Debe tener solo los nombres y valores de ejemplo.

Este `.gitignore` sirve para este proyecto y para otros parecidos de Node.js. Si buscas uno más general, mira [Ultimate-Gitignore](https://github.com/mrayth/Ultimate-Gitignore).

## Paso 3: inicia el repositorio

```bash
git init -b main
```

Esto crea una carpeta oculta, `.git`, donde se guardará el historial. La opción `-b main` llama `main` a la rama principal. Todavía no ha salido nada de tu ordenador.

## Paso 4: prepara los archivos y revísalos

```bash
git add .
git status
```

`git add .` prepara todo lo que no esté ignorado y `git status` te lo muestra. **Lee esa lista entera.** Es el momento de comprobar que no se ha colado algo indebido. Ten en cuenta que `.gitignore` sí debe aparecer en la lista.

> **Windows:** es normal ver avisos como `LF will be replaced by CRLF`. Se refieren a la forma de marcar los finales de línea y no impiden seguir.

Puedes contar los archivos:

```bash
git ls-files | wc -l
```

En QuéComo salen 43. Si te salen miles, casi seguro que se ha colado `node_modules`.

Comprueba qué archivos de entorno van a subir:

```bash
git ls-files | grep '\.env'
```

El único resultado debe ser `.env.example`. Ábrelo y confirma que no tiene ninguna clave real. Si no tienes ese archivo, no debe salir nada.

Revisa también que no haya claves escritas dentro del código. 

Si hay un archivo que no debe subir, añádelo al `.gitignore` y sácalo de la lista. El archivo sigue existiendo en tu disco, pero no se subirá a ningún sitio:

```bash
git rm --cached ruta/del/archivo
git add .gitignore
```

## Paso 5: guarda la primera versión

```bash
git commit -m "Primera versión de QuéComo"
```

Un *commit* es una foto del proyecto con una descripción. Ya tienes historial, de momento solo en tu ordenador.

## Paso 6: crea el repositorio en GitHub y sube el proyecto

Usa **una** de estas dos opciones.

### Opción A: desde la terminal

```bash
gh repo create quecomo --private --source=. --remote=origin --push
```

Con esa única orden se crea el repositorio, se enlaza con tu carpeta y se sube el código.

- `quecomo` es el nombre del repositorio.
- `--private` hace que solo lo veas tú y quien invites. Puedes hacerlo público más adelante.
- `--source=.` indica que el proyecto es la carpeta actual.
- `--remote=origin` llama `origin` a la dirección de GitHub.
- `--push` sube los cambios.

### Opción B: desde la web

1. Entra en [github.com/new](https://github.com/new).
2. Escribe el nombre, `quecomo`, y elige **Private**.
3. **No** añadas README, `.gitignore` ni licencia. El repositorio tiene que estar vacío.
4. Pulsa **Create repository**.
5. Después, en la terminal, cambia `TU_USUARIO` por tu nombre de usuario:

```bash
git remote add origin https://github.com/TU_USUARIO/quecomo.git
git push -u origin main
```

## Paso 7: comprueba el resultado

```bash
git status
gh repo view --web
```

El primer comando debe decir que tu rama está actualizada con `origin/main`. El segundo abre el repositorio en el navegador. Verifica que están tus archivos y que `.env` **no** aparece.

## A partir de ahora

Cada vez que termines un cambio:

```bash
git status
git add .
git commit -m "Describe lo que has cambiado"
git push
```

Mantén la costumbre de mirar `git status` antes de `git add .`. Y si es un repositorio compartido haz `git pull` antes de tocar nada para traerte los cambios del resto del equipo.

![Flujo de Git: add, commit y push llevan los cambios hasta GitHub; pull los trae de vuelta](../../../assets/tutoriales/flujo-git-github.png)

## Si algo falla

Los mensajes pueden salir en inglés o en español, según tu instalación.

- **`remote origin already exists`**: la carpeta ya tiene una dirección guardada. Corrígela con `git remote set-url origin URL_CORRECTA`.
- **`src refspec main does not match any`**: no hay ningún commit en la rama `main`. Repite el paso 5 y comprueba el nombre de la rama con `git branch`.
- **`rejected` y `fetch first`**: el repositorio de GitHub no estaba vacío. Lo más sencillo es crear otro vacío y cambiar la dirección con `git remote set-url`.
- **`Authentication failed`**: GitHub no admite la contraseña de tu cuenta en la terminal. Ejecuta `gh auth login`.
- **Has subido una clave**: anúlala y genera otra en el servicio correspondiente. Hazlo lo primero. Borrar el archivo no basta, porque sigue en el historial.

Si tienes algún proyecto que solo existe en tu disco, empieza por ese. La primera vez conviene ir despacio, sobre todo en los pasos 2 y 4.

Si usas un agente de IA como Claude, Codex o Antigravity ellos pueden hacer casi todo esto por ti con una pequeña configuración inicial que ellos mismos te pedirán. Solo tienes que pedirlo en lenguaje natural y quizás tengas que instalar algún plugin, skill o MCP. En cualquier caso siempre viene bien saber cómo funciona todo esto por debajo.

Espero que te haya sido útil. Usar Git con GitHub o GitLab es como saltar con red: si algo falla, no te vas a partir la cabeza.

## Próximamente: trae a tu ordenador un proyecto que está en GitHub

Ahora tu proyecto vive en dos sitios, tu ordenador y GitHub. Falta el camino de vuelta.

En la tercera parte de la serie harás el recorrido contrario, paso a paso: partirás de un repositorio que ya está en GitHub, tuyo o de otra persona, y lo tendrás funcionando en tu ordenador. Es lo que necesitas cuando estrenas equipo, cuando quieres seguir trabajando desde otro ordenador o cuando alguien te invita a su proyecto.

Verás cómo descargarlo con `git clone`, cómo instalar lo que el proyecto necesita para arrancar, qué hacer con los archivos que se quedaron fuera por el `.gitignore` (como el `.env` con las claves) y cómo mantenerlo al día con `git pull`. Igual que aquí, con instrucciones para Windows, Mac y Linux.
