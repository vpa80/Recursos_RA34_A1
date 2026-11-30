const {CalculaTipo} = require("./index.js");

//Se han elegido los siguientes casos de prueba para la función CalculaTipo:
// - Vendedor de tipo 5: Ventas = 600, Devoluciones = 0
// - Vendedor de tipo 4: Ventas = 600, Devoluciones = 100
// - Vendedor de tipo 3: Ventas = 400, Devoluciones = 100
// - Vendedor de tipo 2: Ventas = 400, Devoluciones = 300
// - Vendedor de tipo 1: Ventas = 600, Devoluciones = 400
// - Vendedor de tipo 0: Ventas = 600, Devoluciones = 600
// Con estos valores comprobamos los seis tipos de vendedor
// y las diferentes condiciones de la funcion CalculoTipo.

test("Vendedor de tipo 5", () => {
    expect(CalculaTipo(600, 0)).toBe(5);
});

test("Vendedor de tipo 4", () => {
    expect(CalculaTipo(600, 100)).toBe(4);
});

test("Vendedor de tipo 3", () => {
    expect(CalculaTipo(400, 100)).toBe(3);
});

test("Vendedor de tipo 2", () => {
    expect(CalculaTipo(400, 300)).toBe(2);
});

test("Vendedor de tipo 1", () => {
    expect(CalculaTipo(600, 400)).toBe(1);
});

test("Vendedor de tipo 0", () => {
    expect(CalculaTipo(600, 600)).toBe(0);
});