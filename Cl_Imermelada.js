class Cl_Imermelada {
    constructor() {
        this.inSabor = document.getElementById("sabor");
        this.inCosto = document.getElementById("costo");
        this.inCantidad = document.getElementById("cantidad");
        this.inUbicacion = document.getElementById("ubicacion");
        this.btProcesar = document.getElementById("procesar");
        this.salida = document.getElementById("salida");
    }

    leerSabor() { return this.inSabor.value; }
    leerCosto() { return this.inCosto.value; }
    leerCantidad() { return this.inCantidad.value; }
    leerUbicacion() { return this.inUbicacion.value; } 

    reportar(mermelada) {
        this.salida.innerHTML = `
            <p>Monto del recargo: $${mermelada.calcMontoRecargo().toFixed(2)}</p>
            <p>Precio de venta: $${mermelada.calcPrecioVenta().toFixed(2)}</p>
            <p>Monto base (sin descuento): $${mermelada.calcMontoBase().toFixed(2)}</p>
            <p>Monto del descuento: $${mermelada.calcMontoDescuento().toFixed(2)}</p>
            <p>IVA aplicado: $${mermelada.calcIva().toFixed(2)}</p>
            <hr>
            <p><strong>Total a Pagar: $${mermelada.calcTotalPagar().toFixed(2)}</strong></p>
        `;
    }
}