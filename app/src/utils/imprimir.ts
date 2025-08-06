import { Imprimivel } from "./imprimivel.js";

export function imprimir(...objetos: Imprimivel[]): void {
 for (let objeto of objetos) {
   console.log(objeto.paraTexto());
 }
}
