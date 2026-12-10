---
taller: clasifica-documentos-ia
modulo: 3
titulo: Saca el texto y hazle la primera pregunta
resumen: Ves lo mismo que verá la IA, descubres los escaneos y consigues que el modelo fiche un documento con una respuesta ordenada.
minutos: 20
---

## Primero, lo que verá la IA

La IA no ve el PDF como tú, con su logo y sus colores. Solo recibe el texto que Python consigue sacar de él. Antes de preguntarle nada, conviene ver ese texto. Pide este primer programa a tu chat o a tu agente de uso habitual (no al de ollama):

```text
Contexto: tengo Python con pypdf instalado. Trabajo en una carpeta
que contiene la subcarpeta cajon/ con unos 40 archivos PDF.

Quiero un programa leer.py que recorra todos los PDF de cajon/
(en orden alfabético) y, para cada uno, muestre en pantalla:
- el nombre del archivo,
- cuántos caracteres de texto tiene, sumando todas sus páginas,
- los primeros 150 caracteres del texto, en una sola línea.
Si un PDF tiene menos de 30 caracteres, que en lugar del texto
ponga «SIN TEXTO: ¿es un escaneo?».

Usa pypdf. Código sencillo y comentado. Dame el código completo.
```

Guárdalo como `leer.py` y ejecútalo. Si usas un agente, él lo creará y lo ejecutará por ti.

Recorre la lista con calma. Verás que de casi todos los PDF sale texto legible, aunque a veces desordenado, y que **dos salen vacíos**: son los escaneos. Una foto de un papel no tiene letras que leer, solo píxeles. El programa final tendrá que apartarlos para que los mires tú.

## La primera pregunta, documento a documento

Ahora el programa va a preguntar a la IA por un solo PDF. Abre una conversación nueva y pide esto. Si elegiste el modelo grande en el módulo 2, cambia el nombre:

```text
Contexto: tengo Python con pypdf y la librería ollama instaladas,
y Ollama funcionando en mi ordenador con el modelo qwen3.5:4b.

Quiero un programa probar_ia.py que reciba el nombre de un PDF
(por ejemplo: python probar_ia.py cajon/factura.pdf), saque su texto
con pypdf y le pida al modelo que lo fiche. El modelo debe responder
en JSON con estos cuatro campos:
- tipo: uno de Factura, Presupuesto, Albarán, Contrato, Certificado,
  Notificación oficial, Carta u Otro;
- emisor: quién manda el documento (la empresa u organismo);
- fecha: la fecha del documento, en formato AAAA-MM-DD;
- resumen: de qué trata, en una frase de menos de 15 palabras.

Condiciones:
- Explícale al modelo que los documentos los recibe una empresa
  llamada Academia Horizonte S.L., que nunca es el emisor.
- Dile que se fije en el contenido y no en el nombre del archivo.
- Usa la función chat de la librería ollama, pasándole en format
  un esquema JSON en el que tipo solo admita esos ocho valores.
- Temperatura 0 y think=False, para que responda siempre igual y rápido.
- Manda solo los primeros 4000 caracteres del texto.
- Muestra en pantalla la respuesta del modelo.

Código sencillo y comentado. Dame el código completo.
```

Pruébalo con tres documentos:

```bash
python probar_ia.py cajon/factura.pdf
python probar_ia.py "cajon/escaneo final.pdf"
python probar_ia.py cajon/001.pdf
```

Tardará un poco si el equipo no es muy potente o tiene poca memoria, es el precio que pagamos
por trabajar con un modelo en local.

Las comillas hacen falta cuando el nombre del archivo tiene espacios. La respuesta tendrá esta forma:

```json
{"tipo": "Certificado", "emisor": "Instituto Datos Claros", "fecha": "2026-11-06",
 "resumen": "Certificado de asistencia a un curso de protección de datos"}
```

`factura.pdf` era un certificado, y la IA no se ha dejado engañar por el nombre.

## Por qué la petición es así

Tres detalles de la petición marcan la diferencia entre una IA que charla y una que trabaja para tu programa:

1. **Una lista cerrada de tipos.** Si la IA pudiera inventarse los tipos, un día diría «Factura», otro «factura de proveedor» y otro «Fra.», y acabarías con diez carpetas para lo mismo.
2. **La respuesta en JSON con un esquema.** JSON es un formato de texto ordenado en campos que Python lee sin esfuerzo. El esquema obliga al modelo a dar exactamente esos cuatro campos, ni uno más ni uno menos.
3. **Temperatura 0.** La temperatura controla cuánto improvisa el modelo. A 0 responde siempre lo mismo ante el mismo documento, que es lo que quieres en un trabajo administrativo.

## Si algo falla

**El programa no encuentra el modelo o no conecta.** Comprueba que Ollama está abierto (su icono junto al reloj) y que el nombre del modelo en el programa es exactamente el que descargaste. `ollama list` te lo dice.

**Tarda muchísimo.** La primera pregunta siempre tarda más porque el modelo se carga en memoria. Si todas tardan más de un minuto, pasa al modelo pequeño o cierra programas que consuman memoria.

**La respuesta no tiene sentido.** Pega en el chat lo que ha salido y lo que esperabas, como en los talleres anteriores:

```text
Al ejecutar probar_ia.py con cajon/001.pdf me sale esto:
[pega lo que sale]
Y yo esperaba que el tipo fuera Contrato. ¿Qué cambio en el programa?
```
