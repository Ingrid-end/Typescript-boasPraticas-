// Decorator de propriedade
export function domInjector(seletor: string) {
  // como não vamos gravar nada e mão vamos alterar o valor, não usa o PropertyDescriptor
  return function (
    // Não é a instacia do negociacao-controller
    target: any,
    propertyKey: string
  ) {
    
    let elemento: HTMLElement;
    // Modifica protype - target re adicionando getter para a propriedade - propertykey.
    // transfrorma minha rereferência
    const getter = function () {
       if(!elemento) {
      // busca elemento do DOM com o seletor para injetar no propertyley
        elemento = <HTMLElement>document.querySelector(seletor);
      }
      return elemento;
     
    };
     
   
    Object.defineProperty(
      // modifica
      target,
      // nome da propriedade
      propertyKey,
      {
        get: getter,
      }
    );
  };
}
