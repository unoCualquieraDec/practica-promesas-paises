import { getPais } from "./services/getPaisService.js";

const $log = document.getElementById("log");
const line = (t) => { console.log(t); $log.textContent += t + "\n"; };

// Versión con THEN/CATCH
export function mostrarPaisThen(id) {
    line(`Ej2: buscando país id=${id}...`);
    getPais(id)
    .then(pais => {
        line(`Ej2: país -> ${pais.nombre}`);
    })
    .catch(err => {
        line(`Ej2: ERROR -> ${err.message}`);
    });
}

// Botón del ejercicio 2: dispara un caso OK y otro con error
document.getElementById("btnThen")?.addEventListener("click", () => {
    $log.textContent = "";
    console.clear();
  mostrarPaisThen(2);    // éxito
  mostrarPaisThen(999);  // error
});

// Los otros botones solo avisan (no se usan en este ejercicio)
document.getElementById("btnAsync")?.addEventListener("click", () => {
    alert("El Ejercicio 1 se prueba en su rama (async/await).");
});
document.getElementById("btnAll")?.addEventListener("click", () => {
    alert("El Ejercicio 3 se prueba en su rama (Promise.all).");
});
