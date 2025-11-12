import { getPais } from "./services/getPaisService.js";
import { getRegion } from "./services/getRegionService.js";

const $log = document.getElementById("log");
const out = (msg) => { console.log(msg); $log.textContent += msg + "\n"; };

// Función que combina las dos promesas en paralelo
export function mostrarPaisYRegion(id) {
    out(`Ej3: buscando país y región para id=${id}...`);

  // 1) Llamamos primero a getPais(id)
    getPais(id)
    .then(pais => {
      // 2) Ejecutamos ambas promesas en paralelo: el país ya lo tenemos, y pedimos la región
        return Promise.all([Promise.resolve(pais), getRegion(pais.regionId)]);
    })
    .then(([pais, region]) => {
        out(`Ej3: país = ${pais.nombre} | región = ${region.nombre}`);
    })
    .catch(err => {
        out(`Ej3: ERROR -> ${err.message}`);
    });
}

// Botón del ejercicio 3
document.getElementById("btnAll")?.addEventListener("click", () => {
    $log.textContent = "";
    console.clear();

  // Llamadas de prueba (éxito y error)
  mostrarPaisYRegion(1);   // Éxito
  mostrarPaisYRegion(999); // Error
});

// Los otros botones solo avisan
document.getElementById("btnAsync")?.addEventListener("click", () => {
    alert("El Ejercicio 1 se prueba en su rama (async/await).");
});
document.getElementById("btnThen")?.addEventListener("click", () => {
    alert("El Ejercicio 2 se prueba en su rama (.then/.catch).");
});
