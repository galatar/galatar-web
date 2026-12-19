---
taller: clasifica-documentos-ia
modulo: 6
titulo: Entiende el código y adáptalo a tu caso
resumen: Recorres el programa elemento a elemento para saber qué hace cada parte y cuál modificar cuando quieras otros tipos, otros datos u otros documentos.
minutos: 20
---

## Para qué leer el código

No necesitas escribir Python para usar este programa, pero sí saber **dónde está cada cosa**. Así, cuando quieras cambiar algo, le pedirás a tu IA el cambio justo en el sitio justo, y sabrás comprobar que no ha tocado nada más.

Seguimos el `clasificar-pdf.py` de la solución de referencia, que tienes en los recursos del taller. El tuyo tendrá los mismos elementos, aunque tu IA quizá les haya puesto otros nombres. Los fragmentos de código de este módulo están abreviados para que se lean mejor. Si te pierdes, pídele a tu IA: «Explícame qué hace cada función de este programa en una frase».

## El mapa del programa

| Elemento | Qué hace | Cuándo lo modificas |

|---|---|---|
| Configuración (arriba del todo) | Modelo, carpetas, lista de tipos e instrucciones | Casi siempre: aquí está el 90 % de la adaptación |
| `leer_texto` | Saca el texto de un PDF | Si tus documentos no son PDF o son escaneos |
| `preguntar_ia` | Manda el texto al modelo y recoge el JSON | Si cambias de modelo o de proveedor |
| `fecha_valida` y la comprobación del tipo | Python revisa lo que dice la IA | Si añades datos que haya que comprobar |
| `nombre_limpio` y `copiar_sin_pisar` | Inventan el nombre nuevo y copian sin pisar | Si quieres otro nombre u otras carpetas |
| `main` | El bucle que lo une todo y escribe el Excel | Si cambias el recorrido o las columnas |

Los dos programas del módulo 3, `leer.py` y `probar_ia.py`, son los dos primeros elementos sueltos. `clasificar-pdf.py` los junta y añade el resto.

## La configuración: lo que más vas a cambiar

```python
MODELO = "qwen3.5:9b"
CAJON = Path("cajon")
SALIDA = Path("ordenado")
TIPOS = ["Factura", "Presupuesto", "Albarán", "Contrato", ...]
INSTRUCCIONES = f"""Eres el auxiliar administrativo de Academia Horizonte S.L. ..."""
ESQUEMA = {...}
```

- **`MODELO`** es el nombre exacto que te da `ollama list`. Si pruebas otro modelo, cambia solo esta línea y vuelve a medir con `comparar.py`.
- **`CAJON` y `SALIDA`** son las carpetas de entrada y de salida. Pueden ser rutas completas, como `Path("C:/Users/ana/Escaneos")`.
- **`TIPOS`** es la lista cerrada. Se usa en tres sitios a la vez: en las instrucciones, en el esquema y en la comprobación final. Por eso está escrita una sola vez: cambias la lista y los tres sitios se enteran.
- **`INSTRUCCIONES`** es el texto que lee el modelo antes de cada documento. Aquí van el nombre de tu organización y las definiciones de los tipos que se confunden, como hiciste en el módulo 5.
- **`ESQUEMA`** dice qué campos tiene que devolver el modelo. Si quieres un dato nuevo, empieza por aquí (lo verás más abajo).

> **Cuidado con `SALIDA`.** Al empezar, el programa borra esa carpeta entera para partir de cero. Si un día la apuntas a una carpeta con documentos tuyos, los borrará. Usa siempre una carpeta nueva que solo llene el programa.

## Leer el texto

```python
def leer_texto(pdf):
    paginas = PdfReader(pdf).pages
    return "\n".join(pagina.extract_text() or "" for pagina in paginas).strip()
```

`pypdf` abre el PDF, saca el texto de cada página y lo junta. Si una página no tiene texto (un escaneo), devuelve una cadena vacía en lugar de fallar.

Qué puedes cambiar:

- **Documentos de Word.** Pide a tu IA una versión de `leer_texto` que use la librería `python-docx` cuando el archivo acabe en `.docx`. El resto del programa no cambia.
- **Escaneos.** Hay dos caminos: pasar antes los PDF por un programa de reconocimiento de texto (OCR), como `ocrmypdf`, o mandar la imagen al modelo, como se contó al final del módulo 5.

## Preguntar a la IA

```python
respuesta = ollama.chat(
    model=MODELO,
    messages=[
        {"role": "system", "content": INSTRUCCIONES},
        {"role": "user", "content": texto[:4000]},
    ],
    format=ESQUEMA,
    think=False,
    options={"temperature": 0},
)
```

Dos mensajes: las instrucciones (`system`, lo que el modelo es y debe hacer) y el documento (`user`, sobre qué trabajar). `format` le obliga a responder con el esquema, `think=False` le ahorra pensar en voz alta y la temperatura 0 hace que responda igual cada vez.

- **`texto[:4000]`** recorta el documento a sus primeros 4000 caracteres, unas dos páginas. Casi todo lo que identifica un documento está al principio. Si trabajas con contratos largos donde lo importante va al final, súbelo, sabiendo que irá más lento.
- **Cambiar a una IA en la nube** solo afecta a esta función. Pide a tu IA que la reescriba con la librería de tu proveedor, manteniendo las instrucciones y el esquema. Recuerda que entonces los documentos salen de tu ordenador.

## Comprobar lo que dice la IA

```python
ficha["fecha"] = fecha_valida(ficha.get("fecha", ""))
if ficha.get("tipo") not in TIPOS:
    ficha["tipo"] = REVISAR
```

Aquí Python no se fía: si la fecha no existe (un 31 de febrero), la deja vacía; si el tipo no está en la lista, manda el documento a revisar. Es el elemento que más crece cuando pides datos nuevos, porque **todo lo que diga la IA y se pueda comprobar con una regla, es mejor comprobarlo con Python**:

- Un importe tiene que ser un número.
- Una base más su IVA tiene que dar el total.
- Un NIF tiene una forma fija (ocho números y una letra, o letra, siete números y letra o número).
- Un emisor vacío es una mala señal: mejor a `revisar-a-mano`.

## Poner nombre y copiar

```python
nombre = f"{fecha}_{tipo}_{emisor}"
destino = copiar_sin_pisar(pdf, SALIDA / tipo, nombre)
```

`nombre_limpio` convierte cualquier texto en algo seguro para un archivo: quita acentos, pasa a minúsculas y cambia lo raro por guiones. `copiar_sin_pisar` añade `-2`, `-3`... si el nombre ya existe, y copia con `shutil.copy2`, que conserva la fecha del archivo original.

Qué puedes cambiar:

- **El orden del nombre.** Si buscas más por proveedor que por fecha, pon el emisor delante.
- **Las carpetas.** En lugar de una por tipo, una por año y dentro una por tipo: `SALIDA / fecha[:4] / tipo`.
- **Copiar o mover.** Déjalo en copiar. Cuando lleves semanas usándolo sin sorpresas, puedes borrar tú el cajón a mano.

## El bucle y el Excel

`main` recorre `CAJON.glob("*.pdf")`, es decir, los PDF que estén directamente en el cajón, y para cada uno llama a los elementos anteriores en orden. Al final escribe `indice.xlsx` con una fila por documento.

- **Subcarpetas.** Si tu cajón tiene carpetas dentro, cambia `glob` por `rglob` y entrará en todas.
- **Mayúsculas.** En Mac y Linux, `*.pdf` no encuentra `FACTURA.PDF`. Si tus escáneres guardan en mayúsculas, pide que acepte las dos.
- **Columnas del Excel.** Cada dato nuevo del esquema necesita su columna. Está en dos líneas: la de la cabecera (`hoja.append([...])`) y la que añade cada fila.

## comparar.py

```python
ia = leer("indice.xlsx", 1)
correcto = leer("respuestas.xlsx", 1)
```

Lee las dos hojas y crea, para cada una, una lista de pares «archivo → tipo». Después recorre las respuestas correctas, cuenta las que coinciden y apunta las que no. El `1` es la columna del tipo contando desde 0: la A es 0, la B es 1. Si tu Excel de respuestas tiene el tipo en otra columna, ese es el número que cambias.

Solo compara el tipo. Si añades datos nuevos y quieres medirlos, pide que compare también esa columna, y avisa a tu IA de que «Papelería Arcoíris S.L.» y «PAPELERIA ARCOIRIS SL» deben contar como iguales.

## Añadir un dato nuevo, de principio a fin

Supón que quieres el **importe** de cada factura. Fíjate cuantos elementos toca un cambio tan pequeño:

1. **`ESQUEMA`**: un campo nuevo, `importe`, de tipo número.
2. **`INSTRUCCIONES`**: una línea que diga qué es: «importe: el total a pagar en euros, o 0 si el documento no tiene importe».
3. **Comprobación**: que sea un número y no sea negativo.
4. **Excel**: una columna más, con formato de moneda.
5. **`comparar.py`** y **`respuestas.xlsx`**: si quieres medirlo, una columna con el importe correcto.

Pídelo así, para que la IA no toque lo que ya funciona:

```text
Este es mi clasificar-pdf.py:
[adjunta o pega el programa]

Quiero que además saque el importe total de cada documento.
Cambia solo lo necesario en ESQUEMA, INSTRUCCIONES, la comprobación
de la respuesta y las columnas del Excel. Antes del código, dime en
una lista qué partes cambias y por qué. Dame el código completo.
```

## Otros escenarios

| Si quieres... | Cambia sobre todo |
|---|---|
| Ordenar tus propios papeles | `TIPOS`, las definiciones y el nombre de tu organización en `INSTRUCCIONES` |
| Facturas de proveedores con sus importes | `ESQUEMA` (importe, base, IVA, número), las comprobaciones y el Excel |
| Solicitudes, recursos o alegaciones de un registro | `TIPOS` y un campo nuevo `interesado` en vez de `emisor` |
| Documentos de Word o correos guardados | `leer_texto` |
| Escaneos | `leer_texto`, con OCR, o un modelo que vea imágenes |
| Miles de documentos | `main`: que no borre `SALIDA` y salte los ya clasificados |

Sea cual sea el cambio, el ciclo es el del módulo 5: **un cambio cada vez, vuelve a ejecutar y vuelve a medir**. Si los aciertos bajan, recupera la versión anterior de `versiones/` y prueba otra cosa.
