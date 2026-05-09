class Cl_Mermelada {
    constructor(sabor, costo, cantidad, ubicacion) {
        this.sabor = parseInt(sabor);
        this.costo = parseFloat(costo);
        this.cantidad = parseInt(cantidad);
        this.ubicacion = parseInt(ubicacion); 
    }

    calcMontoRecargo() {
    let porcentaje = 0;
    switch(this.sabor) {
        case 1: porcentaje = 0.35; break;
        case 2: porcentaje = 0.30; break;
        case 3: porcentaje = 0.25; break; 
        case 4: porcentaje = 0.20; break;
        case 5: porcentaje = 0.40; break; 
        case 6: porcentaje = 0.10; break;
    }
    return this.costo * porcentaje;
}

    calcPrecioVenta() {
        return this.costo + this.calcMontoRecargo();
    }

    calcMontoBase() {
        return this.calcPrecioVenta() * this.cantidad;
    }

    calcMontoDescuento() {
        if (this.ubicacion === 2) {
            return this.calcMontoBase() * 0.05; 
        } else if (this.ubicacion === 1) {
            return this.calcMontoBase() * 0.025; 
        }
        return 0;
    }

    calcIva() {
        if (this.ubicacion === 1) {
            return (this.calcMontoBase() - this.calcMontoDescuento()) * 0.01;
        }
        return 0;
    }

    calcTotalPagar() {
        return (this.calcMontoBase() - this.calcMontoDescuento()) + this.calcIva();
    }
}