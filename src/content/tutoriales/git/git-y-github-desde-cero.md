---
titulo: "Git y GitHub desde cero: cómo controlar las versiones de un proyecto"
date: 2026-12-16
dateLabel: 16 dic 2026
resumen: Qué es el control de versiones, en qué se diferencian Git y GitHub y los pocos comandos que necesitas para guardar el historial de un proyecto y recuperarlo cuando algo sale mal.
featured: false
tags:
  - git
  - github
  - control de versiones
serie: git
orden: 1
minutos: 15
nivel: Principiante
---

Cuando empiezas a crear una aplicación, una página web o cualquier otro proyecto con ayuda de una IA, es fácil concentrarse en lo más visible: pedir cambios, probar resultados y añadir funciones nuevas.

Pero hay algo que conviene aprender desde el principio: **cómo guardar el historial de un proyecto y cómo recuperar una versión anterior cuando algo sale mal**.

Imagina que llevas varios días trabajando en una aplicación. Le pides a tu asistente de IA una modificación y, después de varios cambios, descubres que algunas funciones han dejado de funcionar. ¿Podrías recuperar el proyecto tal y como estaba antes? ¿Y si mañana quieres seguir trabajando desde otro ordenador? ¿Y si otra persona necesita colaborar contigo?

Para eso existen los sistemas de control de versiones, y las dos herramientas que conviene conocer son **Git y GitHub**.

No necesitas ser programador para usarlas ni conocer todos sus comandos. Basta con entender unas cuantas ideas y aprender un pequeño conjunto de operaciones.

## ¿Qué es un sistema de control de versiones?

Es una herramienta que guarda y organiza el historial de cambios de un proyecto.

En lugar de tener una única carpeta que se modifica continuamente, el sistema conserva distintas versiones del trabajo. Así puedes ver cómo ha evolucionado, saber qué cambió y recuperar un estado anterior cuando lo necesites.

### Una comparación sencilla

Supón que estás trabajando en un documento importante y vas guardando copias:

- `proyecto_primera_version`
- `proyecto_segunda_version`
- `proyecto_version_definitiva`
- `proyecto_version_definitiva_ahora_si`

Seguro que alguna vez has trabajado así. El problema es que cuesta saber qué contiene cada copia, en qué se diferencian y cuál es de verdad la última.

Un sistema de control de versiones acaba con ese desorden: mantiene un historial ordenado de los cambios sin que tengas que duplicar a mano la carpeta cada vez.

### ¿Para qué sirve?

1. **Conservar un historial.** Puedes consultar qué cambios has hecho y cuándo.
2. **Recuperar versiones anteriores.** Si una modificación da problemas, vuelves a un estado anterior del proyecto.
3. **Comparar cambios.** Ves qué archivos han cambiado y qué se ha añadido o eliminado.
4. **Trabajar con otras personas.** Varias personas colaboran en el mismo proyecto sin pasarse carpetas y archivos.
5. **Experimentar con seguridad.** Pruebas ideas nuevas sabiendo que tienes versiones anteriores a las que volver.

Esto último es especialmente útil cuando trabajas con inteligencia artificial: puedes pedirle que modifique muchas partes de una aplicación, probar el resultado y volver atrás si los cambios no funcionan.

### ¿Cómo funciona?

La idea es sencilla: **el sistema registra versiones del proyecto en momentos concretos**.

Cada vez que llegas a un estado que merece la pena conservar, guardas una versión. Esa operación se llama *commit*.

Un commit es una especie de fotografía del proyecto en ese momento. Cada commit tiene:

- Un identificador único.
- La fecha y la persona que lo hizo.
- Una descripción breve de los cambios.
- Una referencia a la versión anterior.

Por ejemplo:

| Versión | Descripción |
|---|---|
| 1 | Estructura inicial del proyecto |
| 2 | Añadido el sistema de acceso |
| 3 | Corregido un error en el formulario |
| 4 | Incorporado el panel de administración |

El resultado es un historial ordenado que cuenta cómo ha evolucionado el proyecto.

> **Importante:** Git no guarda nada por su cuenta cada vez que pulsas una tecla o guardas un archivo. Tú decides cuándo registrar una versión nueva.

## Git y GitHub no son lo mismo

Es habitual oír hablar de Git y GitHub como si fueran la misma cosa, pero son herramientas distintas.

### ¿Qué es Git?

[Git](https://git-scm.com/) es un programa gratuito que se instala en tu ordenador. Controla las versiones de los archivos de un proyecto: guarda el historial, compara cambios y recupera versiones anteriores.

Git trabaja en tu ordenador. No necesitas conexión a Internet para sus funciones básicas.

### ¿Qué es GitHub?

[GitHub](https://github.com/) es un servicio de Internet que aloja repositorios de Git.

Dicho de otra manera, guarda una copia de tu proyecto y de su historial en la nube, para que puedas llegar a ella desde otros equipos, compartirla y colaborar con otras personas. Además incluye herramientas para organizar el trabajo, revisar cambios y gestionar incidencias.

### La relación entre ambos

```mermaid
flowchart TB
    subgraph pc["Tu ordenador"]
        direction LR
        A["Git"] --> B["Repositorio local"]
    end
    B -->|"Subir cambios"| C["GitHub"]
    C -->|"Traer cambios"| B
    class A acento
    class C granate
```

Git se encarga del control de versiones. GitHub aloja una copia del repositorio y te deja acceder a ella desde Internet.

Hay otros servicios parecidos, como GitLab o Bitbucket. Para empezar, usarás Git y GitHub.

## Cómo trabaja Git en tu ordenador

Antes de subir nada a Internet, conviene entender cómo trabaja Git en local, es decir, en tu propio ordenador.

### Un repositorio es un proyecto con historial

Cuando empiezas a usar Git en una carpeta, la conviertes en un **repositorio**: los archivos del proyecto más la información que Git necesita para conservar su historial.

Esa información vive en una carpeta oculta llamada `.git`. No necesitas entrar en ella ni tocar nada: Git se encarga.

Tu proyecto quedaría más o menos así:

```text
mi-proyecto/
│
├── .git/             ← Historial gestionado por Git
├── src/              ← Archivos del proyecto
├── public/           ← Imágenes y otros recursos
├── package.json
└── README.md
```

Si borras la carpeta `.git`, el proyecto sigue ahí, pero pierdes todo su historial.

### Las tres zonas de Git

Para entender Git hay que conocer tres zonas:

1. **Directorio de trabajo** (*working directory*). Es la carpeta del proyecto tal y como la ves en tu ordenador. Aquí creas, editas y borras archivos.
2. **Área de preparación** (*staging area*). Es una zona intermedia donde eliges qué cambios entran en la próxima versión.
3. **Repositorio local**. Es donde Git guarda las versiones que has confirmado con un commit.

Los cambios pasan de una zona a otra así:

```mermaid
flowchart LR
    A["Directorio de trabajo"] -->|"git add"| B["Área de preparación"]
    B -->|"git commit"| C["Repositorio local"]
    class B acento
    class C granate
```

Un ejemplo: en tu aplicación web modificas tres archivos para añadir una pantalla nueva, corregir un error y cambiar el diseño de un formulario.

Git detecta esos cambios, pero todavía no forman parte del historial. Primero eliges qué cambios quieres guardar y después confirmas esa selección. Entonces Git crea una versión nueva.

## Los cinco comandos básicos de Git

No hace falta memorizar cientos de comandos. Para empezar bastan cinco, que escribirás en una terminal: una aplicación que te deja dar instrucciones al ordenador escribiendo texto.

### 1. Iniciar un repositorio: `git init`

Para empezar a usar Git en una carpeta, entra en ella desde la terminal y ejecuta:

```bash
git init -b main
```

Git crea la carpeta oculta `.git` y empieza a controlar las versiones del proyecto.

La opción `-b main` hace que la rama principal se llame `main`. Por ahora basta con saber que es el nombre habitual de la línea principal de trabajo.

Todavía no has guardado ninguna versión ni has subido nada a Internet.

### 2. Consultar el estado: `git status`

Es el comando que más vas a usar:

```bash
git status
```

Te dice en qué situación está el repositorio:

- Qué archivos se han modificado.
- Qué archivos son nuevos.
- Qué cambios están preparados para guardar.
- Si no hay nada pendiente.

Acostúmbrate a usarlo antes y después de cada operación importante.

### 3. Preparar los cambios: `git add`

Para incluir unos cambios en la próxima versión, los preparas con `git add`. Por ejemplo:

```bash
git add index.html
```

Así preparas los cambios de ese archivo. También puedes preparar de una vez todos los archivos modificados y nuevos, salvo los que Git tenga orden de ignorar:

```bash
git add .
```

La segunda forma es cómoda, pero antes comprueba qué estás incluyendo. No conviene guardar por accidente contraseñas, archivos privados o cosas innecesarias.

### 4. Guardar una versión: `git commit`

Con los cambios preparados, creas una versión nueva:

```bash
git commit -m "Añadida la pantalla de inicio"
```

La opción `-m` lleva la descripción de lo que has hecho. Desde ese momento, Git conserva esa versión en el historial de tu ordenador.

Usa mensajes breves pero claros. Así entenderás qué aporta cada versión cuando repases el historial.

> **La primera vez:** Git necesita saber quién firma los commits. Si al hacer el primero te pide tu nombre y tu correo, lo configurarás en el siguiente tutorial; solo hay que hacerlo una vez por ordenador.

### 5. Consultar el historial: `git log`

Para ver las versiones que has guardado:

```bash
git log --oneline
```

Obtendrás una lista de commits con su identificador y su descripción:

```text
a8f31c2 Añadida la pantalla de inicio
b4d21e9 Corregido el formulario de acceso
c7e42a1 Estructura inicial del proyecto
```

Cada línea es una versión guardada, de la más reciente a la más antigua.

### Tu primer ciclo de trabajo

Con esto ya puedes usar Git en un proyecto de tu ordenador. Cada vez que quieras guardar una versión nueva, el proceso será este:

```bash
git status
git add .
git status
git commit -m "Descripción de los cambios"
```

Primero miras qué ha cambiado, después preparas los archivos, vuelves a comprobar qué vas a guardar y por último creas el commit.

No hace falta hacerlo cada vez que guardas un archivo. Hazlo cuando llegues a un estado del proyecto que merezca la pena conservar.

## Dos ideas antes de seguir

### El archivo `.gitignore`

No siempre interesa controlar todos los archivos de una carpeta. Algunos se generan solos, otros guardan configuraciones de tu equipo y algunos contienen contraseñas o claves de acceso.

Para que Git no los tenga en cuenta existe un archivo especial llamado `.gitignore`, donde se escriben los archivos y carpetas que debe ignorar. Por ejemplo:

```text
node_modules/
dist/
.env
```

Son reglas habituales en proyectos web, pero cada proyecto necesita las suyas.

Ojo con un detalle: `.gitignore` solo evita que entren archivos que Git todavía no controla. Si un archivo ya se guardó en un commit, añadirlo después a `.gitignore` no lo borra del historial. Por eso conviene prepararlo **antes** del primer commit, y en el siguiente tutorial verás cómo.

### Las ramas (*branches*)

Hasta ahora has trabajado en una única línea, la rama principal `main`.

Git también permite crear ramas aparte para desarrollar una función nueva o experimentar sin tocar la línea principal. Cuando el trabajo está listo, la rama se integra en `main`:

```mermaid
gitGraph
    commit id: "Versión inicial"
    commit id: "Formulario"
    branch nueva-funcion
    checkout nueva-funcion
    commit id: "Nuevo desarrollo"
    commit id: "Pruebas"
    checkout main
    merge nueva-funcion id: "Integración"
```

Mientras trabajas en la rama, `main` sigue intacta y disponible.

No necesitas aprender todavía a crear y combinar ramas. En proyectos pequeños puedes trabajar en `main` y dejar las ramas para más adelante.

## Llevar tu repositorio a GitHub

Hasta ahora todo está en tu ordenador. Tienes un historial de versiones, pero si el ordenador se estropea o quieres seguir desde otro equipo, no hay ninguna copia fuera. Aquí entra GitHub.

### Crear un repositorio en GitHub

Necesitas una cuenta en [GitHub](https://github.com/). Una vez dentro, puedes crear un repositorio nuevo: el espacio donde se alojarán tu proyecto y su historial.

Al crearlo decides si será:

- **Público:** cualquier persona puede verlo.
- **Privado:** solo tú y las personas a las que autorices.

Para tus primeros proyectos es mejor que sean privados, sobre todo mientras aprendes y compruebas qué archivos estás compartiendo.

### Conectar Git con GitHub

Ya tienes tu repositorio local y otro en GitHub. Falta conectarlos.

Para eso Git usa un *remoto* (*remote*): una dirección que apunta a otro repositorio con el que intercambiar cambios. A la conexión principal con GitHub se le suele llamar `origin`.

```mermaid
flowchart LR
    A["Repositorio local<br/>en tu ordenador"] <-->|"origin"| B["Repositorio remoto<br/>en GitHub"]
    class A acento
    class B granate
```

La conexión se configura una sola vez (lo harás paso a paso en el siguiente tutorial). A partir de ahí, Git recuerda la relación entre los dos repositorios.

### Los comandos para hablar con GitHub

**`git push`: subir cambios.** Cuando has guardado versiones en tu ordenador y quieres enviarlas a GitHub:

```bash
git push
```

Git envía los commits que todavía no están en el repositorio remoto. La primera vez se escribe algo más largo, `git push -u origin main`, para dejar fijado a dónde se suben los cambios; después basta con `git push`.

**`git pull`: traer cambios.** Cuando quieres traer a tu ordenador los cambios que hay en GitHub:

```bash
git pull
```

Es imprescindible si trabajas desde varios ordenadores o con otras personas.

**`git clone`: descargar un proyecto.** La primera vez que vayas a trabajar en otro equipo, descarga una copia completa del repositorio, con todo su historial:

```bash
git clone DIRECCION_DEL_REPOSITORIO
```

Solo se hace una vez por equipo. Después, para ponerte al día, usarás `git pull`.

### El ciclo completo

Si trabajas desde más de un sitio, el día a día queda así:

```mermaid
flowchart TD
    A["git pull<br/>traes lo último de GitHub"] --> B["Modificas archivos"]
    B --> C["git status"]
    C --> D["git add"]
    D --> E["git commit"]
    E --> F["git push<br/>GitHub queda al día"]
    F -.->|"la próxima vez"| A
    class A,F granate
    class E acento
```

Y este es el resumen de los comandos:

| Situación | Comando |
|---|---|
| Consultar los cambios | `git status` |
| Preparar los archivos | `git add .` |
| Guardar una versión | `git commit -m "Descripción"` |
| Subir los cambios | `git push` |
| Traer cambios de GitHub | `git pull` |
| Descargar un proyecto | `git clone DIRECCION` |

## Git cuando trabajas con inteligencia artificial

Las herramientas de IA permiten crear aplicaciones y modificar proyectos sin escribir tú todo el código. Pero eso no significa renunciar a controlar lo que pasa con tus archivos. De hecho, Git es todavía más importante cuando trabajas con un agente de IA.

Imagina este escenario:

1. Tienes una versión del proyecto que funciona bien.
2. Le pides a la IA que añada una función nueva.
3. La IA modifica varios archivos.
4. Pruebas la aplicación y algo ha dejado de funcionar.

Si habías guardado antes una versión con Git, tienes un punto claro al que volver.

### Ver y deshacer lo que ha cambiado

Para ver exactamente qué ha tocado la IA desde tu último commit:

```bash
git diff
```

Verás, archivo por archivo, las líneas añadidas (en verde, con `+`) y las eliminadas (en rojo, con `-`). Pulsa `q` para salir.

Si no te convence nada de lo que ha hecho, puedes devolver los archivos al estado de tu último commit:

```bash
git restore .
```

> **Cuidado:** `git restore .` borra para siempre los cambios que no habías guardado en un commit. Y no toca los archivos nuevos que haya creado la IA: `git status` te los mostrará y puedes borrarlos a mano.

Volver a commits más antiguos también es posible, pero lo verás más adelante en la serie.

### Tres hábitos

También puedes pedirle a la IA que consulte el estado de Git, que te enseñe los cambios o que prepare un commit con una buena descripción. No necesitas dominar los detalles técnicos para supervisarlo, pero sí mantener tres hábitos:

1. **Guarda versiones con regularidad.** Antes de pedirle a la IA un cambio importante, asegúrate de tener guardada una versión que funcione.
2. **Revisa los cambios.** No aceptes sin más todo lo que propone. Mira qué archivos ha modificado y qué pretende hacer.
3. **No subas información confidencial.** Ni siquiera un repositorio privado es sitio para contraseñas, claves de acceso o datos personales.

La IA puede ayudarte a usar Git, pero tienes que entender lo suficiente para saber qué está haciendo.

## Lo que debes recordar

No necesitas ser un experto en Git para aprovecharlo. Quédate con estas ideas:

- **Git** controla las versiones de un proyecto en tu ordenador.
- **GitHub** aloja una copia del repositorio en Internet.
- Un **repositorio** contiene los archivos del proyecto y su historial.
- Un **commit** guarda una versión nueva.
- `git status` te dice qué está pasando.
- `git add` prepara los cambios que quieres guardar.
- `git commit` registra una versión en el historial de tu ordenador.
- `git push` envía tus commits a GitHub.
- `git pull` trae los cambios que hay en GitHub.

Y, sobre todo, Git y GitHub no sustituyen a las copias de seguridad. Sirven para gestionar versiones y colaborar. Para proteger de verdad un proyecto, haz también copias de seguridad y cuida qué datos compartes.

## Siguiente paso: subir tu primer proyecto a GitHub

Ahora que conoces las ideas básicas, toca ponerlas en práctica.

En el siguiente tutorial partirás de una carpeta con un proyecto real que todavía no usa Git. Instalarás las herramientas, prepararás el proyecto, crearás el repositorio local y lo subirás a GitHub, paso a paso y con instrucciones para Windows, Mac y Linux. Y con especial cuidado de no publicar por accidente contraseñas ni archivos que deben quedarse en tu ordenador.

[Cómo subir un proyecto a GitHub desde Windows, Mac o Linux →](/tutoriales/git/subir-proyecto-a-github/)
