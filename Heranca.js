class NaveEspacial {
    //Atributos (default - automático)
    #estaVoando;

    //Métodos
    constructor(nome) {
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


//Criando classe NaveJedi
class NaveJedi extends NaveEspacial {
    constructor(nome, mestre) {
        super(nome);
        this.mestre = mestre;
    }

    ativarHiperespaco() {
        return `${this.nome} ativou o hiperespaço sob o comando mestre ${this.mestre}!`;
    }
}
//Criando uma instância da c lasse NaveEspacial - Objeto
const minhaNave = new NaveEspacial('Millennium Falcon');
const minhaNaveJedi = new NaveJedi('X-Wing', 'Luke');

console.log(minhaNave);
console.log (minhaNaveJedi.ativarHiperespaco());

