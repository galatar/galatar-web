---
taller: clasifica-documentos-ia
modulo: 4
titulo: Clasifica y ordena el cajón entero
resumen: Conviertes la prueba en un programa que recorre todo el cajón, copia cada PDF a su carpeta con un nombre claro y deja un índice en Excel.
minutos: 20
---

## De un documento a cuarenta

`probar_ia.py` ya sabe fichar un documento. Ahora toca repetirlo con todos y hacer algo útil con las respuestas. Ese es el trabajo de Python.

Antes de pedir el programa, decide tres cosas, porque van en la petición:

- **Copiar, no mover.** El programa deja el cajón como estaba y pone las copias en otra carpeta. Si algo sale mal, borras la carpeta nueva y no has perdido nada.
- **Un nombre que se entienda y no dé guerra.** Por ejemplo, `2026-11-03_factura_papeleria-arcoiris-sl.pdf`. Empezar por la fecha hace que el explorador de archivos los ordene solo. Y sin espacios, acentos ni puntos (salvo el de `.pdf`), el nombre funciona igual en Windows, en Mac, en la nube o al escribirlo en la terminal, sin comillas.
- **Una carpeta para lo dudoso.** Lo que la IA no pueda leer o no sepa clasificar va a `revisar-a-mano`. Mejor diez documentos para mirar que uno guardado en el sitio equivocado.

## La petición

Abre una conversación nueva. Si usas un chat, pega tu `probar_ia.py`; si usas un agente, basta con decirle que lo lea.

```text
Este es mi probar_ia.py, que funciona bien con un documento:
[adjunta el fichero a la petición]

A partir de él quiero un programa clasificar-pdf.py que haga esto
con todos los PDF de la carpeta cajon/, en orden alfabético:

1. Sacar el texto. Si tiene menos de 30 caracteres, no preguntar
   a la IA: es un escaneo y va a la carpeta revisar-a-mano.
2. Preguntar a la IA igual que en probar_ia.py.
3. Comprobar la respuesta con Python: si el tipo no es uno de los
   ocho de la lista, el documento va a revisar-a-mano. Si la fecha
   no es una fecha válida, dejarla vacía.
4. Copiar (nunca mover) el PDF a ordenado/<tipo>/ con el nombre
   fecha_tipo_emisor.pdf, por ejemplo
   2026-11-03_factura_papeleria-arcoiris-sl.pdf. Sin fecha, poner
   sin-fecha. Carpetas y nombres sin espacios, acentos ni puntos:
   en minúsculas, solo letras, números y guiones, con guiones en
   lugar de espacios (Notificación oficial → notificacion-oficial).
   El emisor, de 50 caracteres como máximo. Los de revisar-a-mano
   conservan su nombre original, limpiado igual.
   Si ya existe un archivo con ese nombre, añadir -2, -3...
5. Mostrar una línea por documento: número, nombre original y tipo.

Al terminar, guardar indice.xlsx con una fila por documento y estas
columnas: archivo original, tipo, emisor, fecha, resumen y nuevo
archivo. La última columna, con un enlace que abra la copia.
Cabecera en negrita, filtros activados y la primera fila fija.
Y decir cuánto ha tardado en total.

Si la carpeta ordenado/ ya existe, borrarla al empezar, para que
cada ejecución parta de cero. La carpeta cajon/ no se toca nunca.

Código sencillo y comentado. Dame el código completo.
```

Ejecútalo y mira cómo avanza:

```bash
python clasificar-pdf.py
```

En nuestras pruebas, el modelo grande en un portátil reciente tardó un minuto y medio con los 40 documentos. En un ordenador más modesto tardará más. Es buen momento para ir a por un café: el ordenador está leyendo cuarenta documentos por ti.

## Revisa el resultado

Cuando termine, abre la carpeta `ordenado/` y después `indice.xlsx`. Comprueba:

- ¿Hay una carpeta por tipo y los nombres se entienden? ¿Alguno tiene un espacio, un acento o un punto de más?
- ¿Los dos escaneos están en `revisar-a-mano`?
- ¿Cuántos PDF hay en total entre todas las carpetas? Tienen que ser 40, ni uno menos.
- En el Excel, ¿se abre la copia al pulsar el enlace?
- Filtra la columna *tipo* por «Factura» y lee los resúmenes. ¿Cuadran con lo que esperarías?

Seguramente verás algún documento en la carpeta equivocada. No lo arregles todavía: en el módulo 5 vas a medirlo con números.

## Cuando algo no está bien

**Faltan documentos.** Si hay menos de 40 copias, es probable que dos documentos hayan recibido el mismo nombre y uno haya pisado al otro. Por eso la petición pide añadir -2, -3... Cuéntaselo a la IA:

```text
En la carpeta ordenado/ hay 38 PDF y en cajon/ hay 40.
Creo que algunos se pisan al tener el mismo nombre. Corrígelo
para que nunca se sobrescriba un archivo y dame el código completo.
```

**El emisor sale escrito de varias formas.** «TecnoRed Soluciones S.L.» y «TECNORED SOLUCIONES S.L.» son la misma empresa. Es un fallo pequeño y puedes vivir con él, pero si te molesta, pide al programa que escriba el emisor con mayúscula solo al principio de cada palabra.

> **Guarda la versión buena.** Cuando el programa funcione, copia `clasificar-pdf.py` en una carpeta `versiones/` con el nombre `clasificar-pdf-v1.py`, como en los talleres anteriores.
