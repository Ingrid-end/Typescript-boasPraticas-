import { Imprimivel } from "../utils/imprimivel.js";

                    // extends: não existe herança multipla em TypeScript
export class Negociacao implements Imprimivel {
                    //    Usamos implements q assim posso implementar quantas interfaces eu quiser
    constructor(
        private _data: Date, 
        public readonly quantidade: number, 
        public readonly valor: number
    ) {
        // Chama o construtor da superclasse (Imprimivel) - se usasse extends
        // super();
    }

    get volume(): number {
        return this.quantidade * this.valor;
    }

    public paraTexto(): string {
        return `Data: ${this._data}, Quantidade: ${this.quantidade}, Valor: ${this.valor}`;
    }

    get data(): Date {
        const data = new Date(this._data.getTime());
        return data;
    }

    public static criaDe(dataString: string, quantidadeString: string, valorString: string): Negociacao {
        const exp = /-/g;
        const date = new Date(dataString.replace(exp, ','));
        const quantidade = parseInt(quantidadeString);
        const valor = parseFloat(valorString);
        return new Negociacao(date, quantidade, valor);
    }
}