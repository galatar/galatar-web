---
taller: clasifica-documentos-ia
modulo: 2
titulo: Instala la IA en tu ordenador
resumen: Instalas Ollama, descargas un modelo, le haces tu primera pregunta y abres el cajón de prueba.
minutos: 15
---

## Paso 1. Instala Ollama

Ollama es un programa gratuito que descarga modelos de IA y los hace funcionar en tu ordenador. Entra en [ollama.com](https://ollama.com), pulsa *Download*, elige tu sistema (Windows, macOS o Linux) e instálalo como cualquier otro programa.

Si lo necesitas, tienes un tutorial más completo en https://juananruiz.com/posts/instalar-ollama-ia-local

Al terminar, abre una terminal y escribe:

```bash
ollama --version
```

Si sale un número de versión, Ollama está funcionando. En Windows y macOS se queda en segundo plano y verás su icono junto al reloj.

## Paso 2. Descarga un modelo

Un modelo es el «cerebro» que vas a usar. En este taller usamos **qwen3.5**, que entiende bien el español. Hay varios tamaños: cuanto más grande, más acierta y más despacio va. Elige según la memoria de tu ordenador:

| Memoria del ordenador | Modelo | Descarga |
|---|---|---|
| 8 GB | `qwen3.5:4b` | unos 3,5 GB |
| 16 GB o más | `qwen3.5:9b` | unos 7 GB |

Descárgalo con este comando (cambia el nombre si eliges el grande):

```bash
ollama pull qwen3.5:4b
```

Tarda un rato según tu conexión. Solo se hace una vez.

> **¿No sabes cuánta memoria tienes?** En Windows: *Configuración → Sistema → Información*, en «RAM instalada». En macOS: menú Apple → *Acerca de este Mac*, en «Memoria».

## Paso 3. Tu primera pregunta

Antes de escribir ningún programa, habla tú con el modelo para ver cómo responde:

```bash
ollama run qwen3.5:4b "¿Qué diferencia hay entre una factura y un albarán? Responde en dos frases."
```

La primera respuesta tarda unos segundos porque el modelo se carga en memoria. Las siguientes van más rápido. Si quieres, quita la pregunta del comando y tendrás una conversación; para salir escribe `/bye`.

Todo lo que acabas de hacer ha ocurrido dentro de tu ordenador. Puedes comprobarlo desconectando el wifi y repitiendo la pregunta.

## Paso 4. Prepara tu carpeta y el cajón de prueba

Crea una carpeta llamada `clasifica-ia` en un sitio fácil de encontrar, por ejemplo en *Documentos*.

Descarga el **cajón de prueba** de los recursos de este taller y descomprímelo dentro. Te quedará así:

```text
clasifica-ia/
├── cajon/              ← 40 PDF inventados y mal nombrados
└── respuestas.xlsx     ← qué es cada uno (no lo abras todavía)
```

Abre cuatro o cinco PDF del cajón. Verás facturas de proveedores con formatos muy distintos, presupuestos, albaranes, contratos, certificados, cartas y algún aviso oficial. Y fíjate en dos cosas:

- **Los nombres mienten.** `factura.pdf` no es una factura. Por eso el programa tiene que leer el contenido.
- **Hay escaneos.** Algún PDF es solo una foto del papel, sin texto dentro. Intenta seleccionar una palabra con el ratón: en un escaneo no podrás.

`respuestas.xlsx` dice qué es cada documento de verdad. Lo usarás en el módulo 5 para medir cuántos acierta la IA, así que de momento déjalo cerrado.

## Paso 5. Instala las librerías de Python

En la terminal, dentro de tu carpeta, instala las tres librerías que usarán los programas:

```bash
pip install pypdf openpyxl ollama
```

- `pypdf` saca el texto de los PDF.
- `openpyxl` escribe el índice en Excel.
- `ollama` permite que tu programa hable con el modelo, igual que acabas de hacer tú desde la terminal.

Si el comando falla, pega el error en tu chat de IA. La instalación de IA la hemos 
visto ya en el módulo de un taller más básico: https://galatar.com/talleres/clasifica-documentos-ia/modulo-2/
