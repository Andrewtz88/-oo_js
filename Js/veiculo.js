class Veiculo {
    constructor(modelo, marca, ano) {
        this.modelo = modelo;
        this.marca = marca;
        this.ano = ano;
    }

    exibirInformacoes() {
        console.log(`Modelo: ${this.modelo}`);
        console.log(`Marca: ${this.marca}`);
        console.log(`Ano: ${this.ano}`);
    }

    ligar() {
        console.log(`${this.modelo} ligou.`);
    }
}