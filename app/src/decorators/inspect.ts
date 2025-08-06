//    Usamos sem as chaves porque o decorator não recebe parâmetros
//    e não precisamos de uma função que retorne outra função
   export function inspect(
        target: any,
        propertyKey: string,
        descriptor: PropertyDescriptor
    ) {
        const metodoOriginal = descriptor.value;

        descriptor.value = function(...args: any[]) {
            console.log(`Método ${propertyKey} foi chamado com os seguintes parâmetros: ${JSON.stringify(args)}`);
            const retorno = metodoOriginal.apply(this, args);
            console.log(`retornou: ${JSON.stringify(retorno)}`);
            return retorno
        }

        return descriptor;
    }