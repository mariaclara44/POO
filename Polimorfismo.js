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

//Criando class NaveSith
class NaveSith extends NaveEspacial {
    constructor(nome, mestre) {
        super(nome);
        this.mestre = mestre;
    }

    ativarHiperespaco() {
        return `${this.nome} entrou no hiperespaco sob o comando do malvado e brabo Lorde ${this.mestre}!`;
    }

}
//Criando uma instância da c lasse NaveEspacial - Objeto
const minhaNave = new NaveEspacial('Millennium Falcon');
const minhaNaveJedi = new NaveJedi('X-Wing', 'Luke');
const minhaNaveSith = new NaveSith('Estrela da Morte', 'Darth Vader');

console.log(minhaNave);
console.log(minhaNaveJedi.ativarHiperespaco());
console.log(minhaNaveSith.voar());

console.log(minhaNave.receberInfo());
console.log(minhaNaveJedi.ativarHiperespaco());
console.log(minhaNaveSith.ativarHiperespaco());
