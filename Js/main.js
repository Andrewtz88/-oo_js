const carro1 = new Carro("Civic", "Honda", 2022, 4);
const carro2 = new Carro("Corolla", "Toyota", 2021, 4);

const moto1 = new Moto("CB 500", "Honda", 2020, 500);

// Carro 1
carro1.exibirInformacoes();
carro1.ligar();
carro1.abrirPortaMalas();

console.log("----------------");

// Carro 2
carro2.exibirInformacoes();
carro2.ligar();
carro2.abrirPortaMalas();

console.log("----------------");

// Moto
moto1.exibirInformacoes();
moto1.ligar();
moto1.empinar();