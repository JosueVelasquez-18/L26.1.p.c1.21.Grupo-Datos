/**
 * 21.	GRUPOS DE DATOS
Sean los siguientes grupos de datos: (cod, d1 y d2), (A, 10, 5), (B, 4, 8), (C, 2, 6), (D, 3, 9), (E, 1, 5). Para cada grupo, el d3 es el promedio de los otros datos. Se desea conocer el promedio de cada grupo de datos, y cual grupo tiene el mayor promedio.
Para este caso, la salida debe ser así:
El grupo A tiene un promedio de 7.50
El grupo B tiene un promedio de 6.00
El grupo C tiene un promedio de 4.00
El grupo D tiene un promedio de 6.00
El grupo E tiene un promedio de 3.00

 */
import Cl_datos from "./Cl_datos.js";
import Cl_grupo from "./Cl_grupo.js";
const grupo = new Cl_grupo();
const datos1 = new Cl_datos("A", 10, 5);
const datos2 = new Cl_datos("B", 4, 8);
const datos3 = new Cl_datos("C", 2, 6);
const datos4 = new Cl_datos("D", 3, 9);
const datos5 = new Cl_datos("E", 1, 5);
grupo.procesarGrupo(datos1);
grupo.procesarGrupo(datos2);
grupo.procesarGrupo(datos3);
grupo.procesarGrupo(datos4);
grupo.procesarGrupo(datos5);
let body = document.getElementsByTagName("body")[0];
if (body) {
    body.innerHTML += `El grupo ${datos1.cod} tiene un promedio de ${datos1.promedioGrupo().toFixed(2)}<br>`;
    body.innerHTML += `El grupo ${datos2.cod} tiene un promedio de ${datos2.promedioGrupo().toFixed(2)}<br>`;
    body.innerHTML += `El grupo ${datos3.cod} tiene un promedio de ${datos3.promedioGrupo().toFixed(2)}<br>`;
    body.innerHTML += `El grupo ${datos4.cod} tiene un promedio de ${datos4.promedioGrupo().toFixed(2)}<br>`;
    body.innerHTML += `El grupo ${datos5.cod} tiene un promedio de ${datos5.promedioGrupo().toFixed(2)}<br>`;
    body.innerHTML += `<br>El grupo con el mayor promedio es ${grupo.mayorPromedio().toFixed(2)}`;
    body.innerHTML += ` y su nombre es ${grupo.nombreMayorPromedio()}`;
}
