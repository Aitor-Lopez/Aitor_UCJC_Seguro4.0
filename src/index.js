
try {
    console.log('Sistema Seguro UCJC Corriendo...');
    console.log('Evento: Servicio Iniciado con exito');
    console.log('Monitorizando puertos...');
}catch (err) {
    console.error('ERROR CRITICO: ' + err.message);
    process.exit(1);
}
