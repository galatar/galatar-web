---
serie: python
orden: 1
titulo: Cómo instalar Python en Windows y Mac sin sufrimiento
resumen: Qué descargar, qué no y cómo comprobar que funciona, con el instalador nuevo de Windows y el de python.org para Mac. Al final instalas tu primera librería.
minutos: 15
nivel: Principiante
---
Siempre digo lo mismo: "El dolor es inevitable, el sufrimiento es opcional". Ja, ja, 
es broma en este caso, aunque lo aplico a mi vida diaría muy en serio. Instalar Python, correr un programa a veces da dolor de cabeza, este tutorial pretende evitarlo de raiz sentando unas buenas bases.

Muchos talleres de Galatar usan Python, el lenguaje con el que se escriben los programas que leen tus Excel y generan tus PDF (y muhcas más cosas que iremos viendo). No hace falta que sepas programar: basta con tenerlo instalado y saber comprobar que responde.

Instalar Python tiene fama de dar guerra, sobre todo en Windows. Casi siempre es por lo mismo: se descarga el programa equivocado, o el ordenador encuentra otro Python antes que el tuyo. En este tutorial vas por el camino que recomiendan hoy los propios autores de Python y sabrás qué hacer si algo sale mal.

Al terminar tendrás:

- Python funcionando en tu ordenador.
- Una forma de comprobarlo en diez segundos.
- Tu primera librería instalada, la que usan los talleres para leer Excel.

## Antes de empezar: la terminal

La terminal es una ventana donde escribes órdenes en lugar de pulsar botones. Da un poco de respeto la primera vez, pero aquí solo vas a escribir tres o cuatro órdenes cortas.

- **Windows 10 y 11:** pulsa la tecla Windows, escribe `Terminal` y ábrela. Si no aparece, busca `PowerShell`, que sirve igual.
- **Mac:** pulsa `Cmd + Espacio`, escribe `Terminal` y pulsa Intro.

Cada vez que veas un recuadro gris como este, escribe su contenido en la terminal y pulsa Intro:

```bash
python --version
```

## ¿Ya lo tienes instalado?

Puede que tu ordenador ya tenga Python. Compruébalo antes de instalar nada:

- **Windows:** escribe `python --version`.
- **Mac:** escribe `python3 --version` (con el 3 al final).

Si responde algo como `Python 3.15.3`, ya lo tienes y puedes saltar a [instalar tu primera librería](#tu-primera-librería). Si el número empieza por `3.10` o más alto, también vale para los talleres.

Si sale un error, se abre la Microsoft Store o aparece una ventana que te ofrece instalar algo, sigue leyendo.

## Instalar Python en Windows

Desde la versión 3.14, Python se instala en Windows con un programa nuevo, el **Python Install Manager** (gestor de instalación de Python). Sustituye al instalador de toda la vida, que deja de publicarse con Python 3.16. Si encuentras un tutorial que te dice que marques la casilla *Add Python to PATH*, está explicando el instalador antiguo.

El gestor instala Python, lo mantiene al día y, si algún día necesitas dos versiones a la vez, las ordena sin que se pisen.

### Paso 1. Instala el gestor desde la Microsoft Store

Abre la Microsoft Store, busca **Python Install Manager** y pulsa **Instalar**. Comprueba que lo publica la Python Software Foundation: hay aplicaciones con nombres parecidos que no son oficiales.

También puedes descargarlo desde [python.org/downloads](https://www.python.org/downloads/). Las dos versiones son idénticas, pero **no instales las dos**, porque no pueden convivir.

> **¿Ordenador del trabajo?** Si la Store está bloqueada o te pide permiso de administrador, no intentes saltártelo. Pide a tu servicio de informática que te instale el Python Install Manager. Es una petición habitual y saben de qué se trata.

### Paso 2. Primer arranque

Cierra la terminal si la tenías abierta, ábrela de nuevo y escribe:

```bash
python
```

La primera vez, el gestor revisa tu configuración y te hace unas preguntas en inglés. Lo normal es que te ofrezca añadir una carpeta al **PATH**, que es la lista de sitios donde Windows busca los programas. Responde que sí (`y` y luego Intro). Si te pregunta por las rutas largas (*long paths*), también conviene decir que sí, aunque te pedirá permiso de administrador.

Si todavía no tienes ninguna versión de Python, el gestor descarga la más reciente él solo. Cuando termine verás algo así:

```text
Python 3.15.3 (...) on win32
Type "help", "copyright", "credits" or "license" for more information.
>>>
```

Ese `>>>` significa que Python te está escuchando. Escribe `2 + 2`, pulsa Intro y te contestará `4`. Para salir, escribe `exit()` y pulsa Intro.

Si te saltaste alguna pregunta del primer arranque, puedes repetirla cuando quieras:

```bash
py install --configure
```

### Paso 3. Comprueba que todo está en su sitio

```bash
python --version
py list
```

El primero te dice qué versión arranca cuando escribes `python`. El segundo enseña todas las versiones que tienes instaladas con el gestor, aunque con una basta.

## Instalar Python en Mac

El Mac trae un Python escondido que usa las herramientas de Apple. Es antiguo e incompleto, y Apple pide que no lo toques. No lo borres: instala el tuyo al lado.

### Paso 1. Descarga el instalador de python.org

Entra en [python.org/downloads/macos](https://www.python.org/downloads/macos/) y descarga la última versión estable (en diciembre de 2026, **Python 3.15.3**). Es un archivo `.pkg` que sirve para todos los Mac, tanto los de chip Apple (M1, M2...) como los de Intel.

### Paso 2. Ejecuta el instalador

Haz doble clic en el `.pkg` y ve pulsando **Continuar**, **Aceptar** la licencia e **Instalar**. Te pedirá la contraseña de tu usuario del Mac, porque instala programas para todo el equipo.

### Paso 3. Instala los certificados

Al terminar se abre una carpeta llamada **Python 3.15** dentro de *Aplicaciones*. Haz doble clic en **Install Certificates.command**. Se abre una terminal, trabaja unos segundos y termina con un mensaje como `update complete`.

Este paso es fácil de olvidar. Sin él, los programas que descargan cosas de internet fallan con un error de certificado (`CERTIFICATE_VERIFY_FAILED`).

### Paso 4. Comprueba que funciona

Cierra la terminal, ábrela de nuevo y escribe:

```bash
python3 --version
```

Debe responder `Python 3.15.3`. En Mac la orden es siempre **`python3`**, con el 3. Si escribes solo `python`, lo normal es que te diga que no encuentra el comando. No has hecho nada mal.

> **¿Te sale una ventana que te ofrece instalar las herramientas para desarrolladores?** Te sale si escribes `python3` antes de haber instalado Python de python.org: es el Python de Apple pidiendo sus herramientas. Puedes cancelarla y seguir con los pasos de arriba.

> **¿Usas Homebrew?** Si ya lo tienes, `brew install python` también funciona. Ese Python no te deja instalar librerías fuera de un entorno virtual, y eso complica los talleres si estás empezando. Si no sabes qué es Homebrew, quédate con el instalador de python.org.

## Tu primera librería

Una librería es un paquete de código escrito por otra persona que puedes usar en tus programas. Los primeros talleres de Galatar empiezan casi todos por la misma: `openpyxl`, que sirve para leer y escribir archivos de Excel.

Las librerías se instalan con **pip**, un programa que viene con Python. Escribe en la terminal:

- **Windows:**

  ```bash
  python -m pip install openpyxl
  ```

- **Mac:**

  ```bash
  python3 -m pip install openpyxl
  ```

Verás unas líneas de descarga y, al final, `Successfully installed openpyxl...`. Para comprobarlo, pídele a Python que la cargue:

- **Windows:** `python -c "import openpyxl; print('openpyxl funciona')"`
- **Mac:** `python3 -c "import openpyxl; print('openpyxl funciona')"`

Si sale `openpyxl funciona`, tu ordenador está listo para cualquier taller.

> **¿Por qué `python -m pip` y no solo `pip`?** Porque así te aseguras de que la librería se instala en el mismo Python que vas a usar. Con varios Python en el ordenador, `pip` a secas puede instalarla en otro, y luego tu programa no la encuentra.

## Si algo sale mal

- **En Windows, `python` abre la Microsoft Store.** Windows tiene un acceso directo que manda a la Store cuando no encuentra Python. Instala el Python Install Manager (paso 1). Si ya lo tienes, busca en Inicio **Alias de ejecución de aplicaciones** y comprueba que el de **Python** está activado.

- **En Windows, `py` arranca una versión antigua o dice *can't open file*.** Queda el lanzador del instalador antiguo. En **Configuración → Aplicaciones instaladas**, desinstala **Python Launcher** y vuelve a abrir la terminal.

- **`command not found`, o *no se reconoce como nombre de un cmdlet*.** La terminal no encuentra Python. Ciérrala y ábrela de nuevo. En Windows, ejecuta `py install --configure` y acepta añadir la carpeta al PATH.

- **En Mac, `python` no existe.** En Mac la orden lleva el 3: usa `python3`.

- **`externally-managed-environment` al usar pip.** Ese Python no deja instalar librerías fuera de un entorno virtual (suele ser el de Homebrew). Instala Python desde python.org, o pide a tu IA que te prepare un entorno virtual en la carpeta del proyecto.

- **`CERTIFICATE_VERIFY_FAILED` en Mac.** Faltan los certificados. Haz doble clic en **Install Certificates.command** (paso 3 del Mac).

Si te sale un error que no está en la tabla, cópialo entero, pégalo en tu chat de IA y dile qué sistema usas y qué orden has escrito. No hace falta que lo entiendas tú.

## Y ahora, ¿qué?

Con Python y `openpyxl` instalados ya puedes hacer el primer taller, [Genera certificados en PDF desde Excel](/talleres/certificados-pdf/). Allí pasas de una hoja con cien asistentes a cien certificados en PDF.

Si prefieres que una IA escriba el programa por ti, tienes las versiones [con un chat de IA](/talleres/certificados-pdf-chat/) y [con un agente de IA](/talleres/certificados-pdf-agente/).
