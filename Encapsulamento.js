class NaveEspacial {
    //Atributos (default - automático)
    #estaVoando

    //Métodos
    constructor(nome, estaVoando) {
        this.nome = nome;
        this.#estaVoando = false;
    }
    voar() {
        this.#estaVoando = true;
        return `${this.nome} está voando pelo espaço!`;
    }

    pousar() {
        this.#estaVoando = false;
    }

    receberInfo() {
        return this.#estaVoando ? 'Sim' : 'Não';
    }
}

//Criando uma instância da c lasse NaveEspacial - Objeto
const minhaNave = new NaveEspacial('Millennium Falcon');

console.log(minhaNave)

console.log(minhaNave.voar());
console.log(`Esta Voando? ${minhaNave.receberInfo() === 'Sim' ? 'Decolagem autorizada' : 'Em solo'}`,
);

minhaNave.pousar();
console.log(`Está voando? ${minhaNave.receberInfo()}`);
