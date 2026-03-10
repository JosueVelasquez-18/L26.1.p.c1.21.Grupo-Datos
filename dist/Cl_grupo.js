export default class Cl_grupo {
    mayPromedio = 0;
    nombreMayPromedio = "";
    constructor() { }
    procesarGrupo(datos) {
        const promedio = datos.promedioGrupo();
        if (promedio > this.mayPromedio) {
            this.mayPromedio = promedio;
            this.nombreMayPromedio = datos.cod;
        }
    }
    mayorPromedio() {
        return this.mayPromedio;
    }
    nombreMayorPromedio() {
        return this.nombreMayPromedio;
    }
}
