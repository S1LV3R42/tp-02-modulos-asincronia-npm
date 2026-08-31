function generarCatalogo(juegos) {
    let informe = `CATÁLOGO DE JUEGOS DE MESA\nCantidad total de juegos: ${juegos.length}\n\n`;
    
    const registros = juegos.map((juego, index) => {
        const estado = juego.disponible ? "Disponible" : "No disponible";
        const categoriasTexto = juego.categorias.join(", ");
        
        return `${index + 1}. ${juego.titulo}
Editorial y año: ${juego.editorial} (${juego.anio})
Participantes: ${juego.jugadoresMin} a ${juego.jugadoresMax}
Categorías: ${categoriasTexto}
Estado: ${estado}`;
    });

    return informe + registros.join("\n\n");
}

// NUEVA FUNCIÓN: Ampliación opcional
function generarResumen(juegos) {
    const cantidadTotal = juegos.length;
    const titulos = juegos.map(juego => juego.titulo);
    // Filtramos los que están disponibles y contamos cuántos quedaron
    const disponibles = juegos.filter(juego => juego.disponible === true).length;

    return {
        cantidadTotal: cantidadTotal,
        titulos: titulos,
        juegosDisponibles: disponibles
    };
}

// Exportamos ambas funciones
module.exports = { generarCatalogo, generarResumen };