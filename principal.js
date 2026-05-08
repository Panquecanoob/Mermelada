window.onload = () => {
    // Instanciamos la vista
    const interfaz = new Cl_Imermelada();

    interfaz.btProcesar.onclick = () => {
        // Leemos los datos
        const s = interfaz.leerSabor();
        const c = interfaz.leerCosto();
        const can = interfaz.leerCantidad();
        const ubi = interfaz.leerUbicacion(); 

        if (c > 0 && can > 0) {
            // Creamos el modelo y procesamos
            const modelo = new Cl_Mermelada(s, c, can, ubi);
            interfaz.reportar(modelo);
        } else {
            alert("Por favor ingrese valores válidos en costo y cantidad.");
        }
    };
};