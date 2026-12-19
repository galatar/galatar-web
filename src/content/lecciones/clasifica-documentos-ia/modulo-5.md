---
taller: clasifica-documentos-ia
modulo: 5
titulo: Mide los aciertos, afina y úsalo de verdad
resumen: Comparas lo que dice la IA con las respuestas correctas, mejoras las instrucciones donde falla y preparas el programa para tus propios documentos.
minutos: 20
---

## No te fíes a ciegas: mide

«Parece que funciona» no basta cuando el programa va a ordenar ficheros importantes. Necesitas un número: de cada cien documentos, ¿cuántos clasifica bien?

Para eso sirve `respuestas.xlsx`, que viene con el cajón de prueba. Tiene en la primera columna el nombre de cada archivo y en la segunda su tipo correcto. Pide a tu IA un programa que compare las dos hojas:

```text
Tengo dos Excel en mi carpeta:
- indice.xlsx: columna A, archivo original; columna B, el tipo
  que ha dicho la IA.
- respuestas.xlsx: columna A, archivo; columna B, el tipo correcto.
Las dos tienen cabecera en la fila 1.

Quiero un programa comparar.py que cuente en cuántos archivos
coincide el tipo y lo muestre así: «Aciertos: 35 de 40 (88 %)».
Debajo, una línea por cada fallo: el archivo, el tipo correcto
y lo que dijo la IA.

Usa openpyxl. Código sencillo. Dame el código completo.
```

Ejecuta `python comparar.py` y apunta el resultado.

## Lee los fallos

El número importa menos que el porqué. Cuando probamos el taller con `qwen3.5:9b`, el primer resultado fue de 35 aciertos de 40, y los fallos eran de dos clases:

- **Los dos escaneos**, que el programa mandó a `revisar-a-mano`. No es un error: es justo lo que le pedimos.
- **Tres cartas clasificadas como «Notificación oficial».** Una empresa de mensajería que avisa de una subida de tarifas, la comunidad de vecinos que convoca una junta... Para la IA, todo aviso sonaba a notificación.

El segundo fallo tiene arreglo, y no está en el programa sino en las instrucciones. Nunca le dijimos a la IA qué diferencia hay entre una notificación oficial y una carta. Alguien nuevo en la oficina habría dudado igual.

Tus resultados pueden ser algo distintos, sobre todo con el modelo pequeño. Busca el patrón: ¿qué tipos confunde entre sí?

## Afina las instrucciones

Añade a las instrucciones una definición corta de los tipos que se confunden. Pide el cambio así, adaptando las definiciones a los fallos que hayas visto tú:

```text
Este es mi clasificar-pdf.py actual:
[pega el programa]

La IA confunde cartas con notificaciones oficiales. Añade a las
instrucciones que recibe el modelo estas definiciones, justo después
de la lista de tipos:
- Notificación oficial: solo si la manda una administración pública
  (ayuntamiento, Hacienda, Seguridad Social, un juzgado...).
  Una empresa o una asociación nunca notifica.
- Carta: avisos, comunicaciones, convocatorias e invitaciones de
  empresas, asociaciones o comunidades de vecinos.
No cambies nada más. Dame el código completo.
```

Vuelve a ejecutar `clasificar-pdf.py` y después `comparar.py`. En nuestra prueba, con esas dos definiciones pasamos de 35 a **38 aciertos de 40**, y los dos que faltaban eran los escaneos. Con todos los documentos que tenían texto, la IA acertó el tipo.

Ese es el ciclo que debes repetir siempre: **medir, leer los fallos, aclarar las instrucciones y volver a medir**. Cambia una cosa cada vez, como en los talleres anteriores, para saber qué ha funcionado.

## Úsalo con tus documentos

Tus papeles no son los de Academia Horizonte, así que antes de usar el programa de verdad haz tres cambios:

1. **El nombre de tu organización.** Cambia «Academia Horizonte S.L.» en las instrucciones por el de tu empresa o tu oficina, para que la IA no la tome por emisor.
2. **Tus propios tipos.** Quizá tú recibes nóminas, solicitudes, recursos o partes de trabajo. Cambia la lista de tipos y añade una definición de cada uno.
3. **Tu propio cajón de prueba.** Elige veinte documentos tuyos variados, clasifícalos a mano en un Excel como `respuestas.xlsx` y mide con `comparar.py`. No uses el programa con todo hasta que acierte casi todos.

Después, el uso diario:

- **Copia tus PDF en `cajon/`** (o en la carpeta donde sueles guardar los documentos entrantes, espero que no sea el "escritorio" y ejecuta `clasificar-pdf.py`. Los originales no se modifican.
- **Revisa siempre la subcarpeta `revisar-a-mano`.** Ahí estarán los escaneos y lo que la IA no ha sabido clasificar.
- **Abre cinco documentos al azar** de las otras carpetas y comprueba que están bien colocados.
- **Tus datos se quedan en casa.** El modelo funciona en tu ordenador, así que puedes usar documentos reales. El índice en Excel, eso sí, contiene esos datos: guárdalo con el mismo cuidado que los PDF.

## Lo que has aprendido

- Repartir el trabajo: la IA entiende y clasifica; Python lee, comprueba, copia y cuenta.
- Obligar a la IA a responder en un formato fijo, con una lista cerrada de opciones.
- Usar un modelo de IA en tu propio ordenador para trabajar con datos reales.
- Medir los aciertos con un cajón de prueba y mejorar las instrucciones donde falla.

## Para ir más allá

- **Los escaneos.** Los modelos qwen3.5 también entienden imágenes. Puedes pedirle a tu IA que convierta la primera página de cada escaneo en imagen y se la mande al modelo, en lugar de apartarla.
- **Sacar más datos.** Además del tipo, la IA puede leer importes, números de factura o plazos. Pídelos como campos nuevos del JSON y deja que Python haga las sumas y compruebe que cuadran.
