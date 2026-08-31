# Trabajo práctico 02 - Catálogo de Juegos de Mesa
Autor: Pablo Gabriel Valdez

## Descripción
Aplicación de consola en Node.js que lee un archivo JSON con juegos de mesa, procesa la información y exporta un informe estructurado en formato de texto utilizando programación asíncrona.

## Instalación
Clonar el repositorio y ejecutar el comando `npm install` en la raíz del proyecto para descargar las dependencias.

## Ejecución
- Para verificar la sintaxis de los archivos: `npm run check`
- Para iniciar la aplicación: `npm start`

## Estructura del proyecto
- `datos/`: Contiene el archivo fuente `juegos.json`.
- `src/`: Contiene la lógica dividida en módulos (`archivos.js`, `juegos.js`, `index.js`).
- `salida/`: Carpeta generada automáticamente con el `catalogo-juegos.txt`.

## Flujo asíncrono
El archivo principal coordina las operaciones mediante `async/await`, esperando a que el disco duro lea los datos antes de transformarlos y bloquear la escritura hasta generar la ruta de salida.

## Dependencias
- `picocolors`: Utilizado para colorear los mensajes de la terminal.

## Conceptos

1. **¿Qué responsabilidad tiene cada módulo?**
`archivos.js` se encarga exclusivamente de las operaciones de entrada/salida del disco duro. `juegos.js` procesa y da formato a los datos (lógica de negocio). `index.js` orquesta la ejecución uniendo ambos módulos y manejando los errores.

2. **¿Qué diferencia existe entre exportar una función y ejecutarla?**
Exportar una función (`module.exports`) simplemente la pone a disposición para que otro archivo la importe. Ejecutarla (`funcion()`) es la orden real para que el motor procese sus instrucciones en ese instante.

3. **¿Qué representa la promesa devuelta por fs.readFile?**
Representa el estado de una operación de lectura que está ocurriendo en segundo plano. Eventualmente se resolverá entregando el contenido del archivo o será rechazada devolviendo un error.

4. **¿Por qué await se utiliza dentro de una función async?**
Porque `await` pausa la ejecución del bloque de código actual hasta que la promesa se resuelva. Para que el hilo principal de Node.js no se bloquee por completo, esta pausa solo está permitida dentro del contexto aislado de una función declarada como `async`.

5. **¿Qué errores pueden llegar al catch de main?**
Cualquier fallo en el flujo: que el archivo `juegos.json` no exista en la ruta especificada, que el JSON esté mal formateado, o que el sistema operativo deniegue los permisos para crear la carpeta `salida`.

6. **¿Por qué se publican package.json y package-lock.json, pero no node_modules?**
Porque los archivos `package*.json` contienen el "plano" ligero de las dependencias exactas que usa el proyecto. Subir `node_modules` es redundante y pesado, ya que cualquier persona puede reconstruir esa carpeta simplemente ejecutando `npm install`.

7. **¿Para qué se utiliza picocolors y por qué figura en dependencies?**
Se utiliza para imprimir textos de colores en la terminal (éxito en verde, error en rojo). Figura en `dependencies` porque es un paquete de terceros fundamental para la ejecución de la aplicación en producción.