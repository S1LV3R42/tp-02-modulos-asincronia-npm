const path = require('node:path');
const pc = require('picocolors');
const { leerDatosJSON, guardarTexto } = require('./archivos.js');
const { generarCatalogo, generarResumen } = require('./juegos.js'); // Con ampliación opcional

async function main() {
    try {
        const rutaDatos = path.join(__dirname, '..', 'datos', 'juegos.json');
        
        // Rutas de salida
        const rutaSalidaTexto = path.join(__dirname, '..', 'salida', 'catalogo-juegos.txt');
        const rutaSalidaJSON = path.join(__dirname, '..', 'salida', 'resumen.json');

        const arregloJuegos = await leerDatosJSON(rutaDatos);
        
        // 1. Procesar y guardar el catálogo de texto
        const informe = generarCatalogo(arregloJuegos);
        await guardarTexto(rutaSalidaTexto, informe);
        
        // 2. Procesar y guardar el resumen JSON (Ampliación opcional)
        const objetoResumen = generarResumen(arregloJuegos);
        const jsonResumen = JSON.stringify(objetoResumen, null, 2);
        await guardarTexto(rutaSalidaJSON, jsonResumen);
        
        console.log(informe);
        console.log(pc.green('\n¡Éxito! El catálogo y el resumen.json se generaron correctamente en la carpeta salida.'));
    } catch (error) {
        console.error(pc.red('Error al procesar el catálogo:'), error.message);
        process.exitCode = 1;
    }
}

main();