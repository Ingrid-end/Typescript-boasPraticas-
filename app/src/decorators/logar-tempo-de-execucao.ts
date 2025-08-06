 export function logarTempoDeExecucao(emSegundos: boolean = false) {
                                //    passando parametros para o decorator
    return function(
        // função construtora - se for metodo statico . se não statico me retorna o prototype
        target: any,
        // nome do metodo
        propertyKey: string,
        // referencia ao metodo original
        descriptor: PropertyDescriptor
    ){
        const metodoOriginal = descriptor.value;

        // Sobre escrever              transaforma os parametros do metodo original em um array
        descriptor.value = function(... args: any[]){
            let divisor = 1;
            let unidade = 'milissegundos';
            if (emSegundos) {
                divisor = 1000;
                unidade = 'segundos';
            }
            const t1 = performance.now();
            // chamar o metodo original
            const retorno = metodoOriginal.apply(this, args); // não podemos chamae o metodo com () pq se não perdemos o .this - mudou o contexto
                                           //chama execução do metodo original passando os contextos e os parametros
            const t2 = performance.now();
            console.log(`O tempo de execução do método ${propertyKey} foi de ${(t2 - t1)/divisor} ${unidade}`);
            retorno;
        }
        return descriptor;
    }
 }