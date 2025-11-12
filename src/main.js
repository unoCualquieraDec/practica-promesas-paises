import { getPais } from "./services/getPaisService.js";

const $log = document.getElementById("log");
const print = (msg) => {
    console.log(msg);
    $log.textContent += msg + "\n";
};

export async function mostrarPaisAsync(id) {
    try {
        print(`Ej1: buscando país id=${id}...`);
        const pais = await getPais(id);
        print(`Ej1: país encontrado → ${pais.nombre} (regionId=${pais.regionId})`);
    } catch (err) {
        print(`Ej1: ERROR → ${err.message}`);
    }
}

document.getElementById("btnAsync")?.addEventListener("click", () => {
  // Limpia la pantalla y consola antes de cada prueba
    $log.textContent = "";
    console.clear();

  // Caso de éxito y caso de error
  mostrarPaisAsync(1);   // Pais válido (exito)
  mostrarPaisAsync(999); // ID inexistente (error)
});

// Los otros botones solo muestran aviso para este ejercicio
document.getElementById("btnThen")?.addEventListener("click", () => {
    alert("Este botón se usará en el Ejercicio 2 (.then/.catch)");
});
document.getElementById("btnAll")?.addEventListener("click", () => {
    alert("Este botón se usará en el Ejercicio 3 (Promise.all)");
});
