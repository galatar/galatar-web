---
taller: clasifica-documentos-ia
modulo: 1
titulo: Descubre qué puede hacer la IA con tus PDF
resumen: El cajón de sastre de siempre, un reparto de papeles entre Python y la IA, y por qué este modelo de IA va a vivir en tu ordenador.
minutos: 10
---

## El problema

Todos tenemos un cajón así: una carpeta con decenas de PDF llamados `escaneo final.pdf`, `descarga (4).pdf` o `documento nuevo (2).pdf`. Facturas, presupuestos, contratos y cartas mezclados. Para saber qué hay dentro hay que abrirlos uno a uno, ordenarlos a mano es una tarde entera.

Un programa normal no puede hacerlo solo. Sabe leer el texto de un PDF, pero no sabe que «Se certifica que el personal ha asistido al curso» es un certificado. Para eso hace falta alguien que **entienda** lo que lee. Ese es el papel de la IA en este taller.

## El reparto de papeles

| Python | La IA |
|---|---|
| Recorre la carpeta y saca el texto de cada PDF | Lee ese texto y entiende qué documento es |
| Comprueba que la respuesta tiene sentido | Dice el tipo, quién lo manda, la fecha y de qué trata |
| Copia cada PDF a su carpeta con un nombre claro | |
| Escribe el índice en Excel y cuenta los aciertos | |

Fíjate en que la IA solo hace una cosa: leer y responder. Todo lo que tiene que salir siempre igual (copiar, nombrar, contar) lo hace Python, que no se equivoca sumando ni se inventa un archivo.

## Una IA que vive en tu ordenador

En los talleres anteriores la IA estaba en un chat, en los servidores de otra empresa. Por eso la regla de oro era trabajar con datos inventados.

Aquí no vale ese truco: el programa tiene que mandar a la IA el texto de tus documentos de verdad, con nombres, importes y direcciones. Por eso usaremos **un modelo que funciona dentro de tu ordenador**, con un programa gratuito llamado Ollama. Tus documentos no salen de tu máquina y no pagas nada por cada consulta.

A cambio, el modelo es más pequeño que el de un chat de pago y va más despacio. Para clasificar documentos sobra, como comprobarás en el módulo 5.

> **¿Y si prefiero una IA en la nube?** También se puede, con la API de un proveedor (Anthropic, OpenAI, Google). Va más rápido y acierta algo más, pero cuesta unos céntimos por documento y tus PDF viajan a sus servidores. Úsala solo con documentos que tengas permiso para enviar fuera. Para adaptar las peticiones de este taller, dile a tu chat o a tu agente qué proveedor usas.

## Lo que necesitas

- Haber hecho el taller [con un chat](/talleres/certificados-pdf-chat/) o el taller [con un agente](/talleres/certificados-pdf-agente/), o saber ya pedir un programa a una IA, ejecutarlo y contarle los errores.
- Python instalado. Si aún no lo tienes, sigue el tutorial [Cómo instalar Python en Windows y Mac sin sufrir](/tutoriales/python/instalar-python/).
- Un ordenador con **8 GB de memoria** o más. Con 16 GB irás más cómodo.

Los programas los escribirá tu chat o tu agente de IA, como en los talleres anteriores. Las peticiones de cada módulo valen para los dos.

## El resultado

Al terminar tendrás una carpeta así:

```text
clasifica-ia/
├── cajon/            ← los PDF tal como llegan (no se tocan)
├── ordenado/
│   ├── factura/      ← 2026-11-03_factura_papeleria-arcoiris-sl.pdf
│   ├── contrato/
│   ├── ...
│   └── revisar-a-mano/
├── clasificar-pdf.py ← el programa
└── indice.xlsx       ← una fila por documento, con enlace a su copia
```

> **Cómo está pensado este taller.** Primero ves a la IA leer un documento. Después clasificas el cajón entero. Al final mides cuántos ha acertado y mejoras las instrucciones, antes de usarlo con tus propios papeles.
