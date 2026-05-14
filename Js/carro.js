class Carro extends Veiculo {
    constructor(modelo, marca, ano, portas) {
        super(modelo, marca, ano);

        this.portas = portas;
    }

    abrirPortaMalas() {
        console.log(`O porta-malas do ${this.modelo} foi aberto.`);
    }
}