const fs = require('node:fs/promises');
const path = require('node:path');

async function leerDatosJSON(ruta) {
    const contenido = await fs.readFile(ruta, 'utf8');
    return JSON.parse(contenido);
}

async function guardarTexto(ruta, contenido) {
    const carpeta = path.dirname(ruta);
    await fs.mkdir(carpeta, { recursive: true });
    await fs.writeFile(ruta, contenido, 'utf8');
}

module.exports = { leerDatosJSON, guardarTexto };