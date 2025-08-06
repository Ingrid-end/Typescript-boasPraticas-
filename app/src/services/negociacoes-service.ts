import { NegociacaoDoDia } from "../interfaces/negociacao-do-dia";
import { Negociacao } from "../models/negociacao";

export class NegociacaoService{
    public obterNegociacoes(): Promise<Negociacao[]>{
            return fetch('http://localhost:8080/dados')
            .then(res => res.json())
            .then((dados : NegociacaoDoDia[]) => {
                return dados.map(dadosDeHoje => {
                    return new Negociacao(
                        new Date(),
                        dadosDeHoje.vezes,
                        dadosDeHoje.montante
                    );
                });
            });
    }
}