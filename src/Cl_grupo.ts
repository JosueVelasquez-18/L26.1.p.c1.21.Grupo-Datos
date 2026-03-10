import Cl_datos from "./Cl_datos.js";

export default class Cl_grupo {
    private mayPromedio: number = 0;
    private nombreMayPromedio: string = "";

    constructor() {}

    procesarGrupo(datos: Cl_datos): void {
        const promedio = datos.promedioGrupo();
        if (promedio > this.mayPromedio) {
            this.mayPromedio = promedio;
            this.nombreMayPromedio = datos.cod;
        }
    }

    mayorPromedio(): number {
        return this.mayPromedio;
    }

    nombreMayorPromedio(): string {
        return this.nombreMayPromedio;
    }
}
