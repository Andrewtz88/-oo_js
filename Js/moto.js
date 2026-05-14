class Moto extends Veiculo {
    constructor(modelo, marca, ano, cilindradas) {
        super(modelo, marca, ano);

        this.cilindradas = cilindradas;
    }

    empinar() {
        console.log(`${this.modelo} empinou.`);
    }
}