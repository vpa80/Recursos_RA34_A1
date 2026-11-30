const {CalculaTipo} = require("./index.js");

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