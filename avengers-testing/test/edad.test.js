const {calcularEdad} = require('../src/edad');

test('calcularEdad', () => {
    const resultado = calcularEdad(2015, 2026);
    expect(resultado).toBe(11);
});

