const {recargarEnergia} = require('../src/recargarEnergia');

test('calcularEnergiaRestante', () => {
    const resultado = recargarEnergia(100, 10);
    expect(resultado).toBe(110);
});

test('calcular energia de summer', () => {
    const resultado = recargarEnergia(80, 10);
    expect(resultado).toBe(90);
});

test('calcular energia de todos', () => {
    const resultado = recargarEnergia(110, 90);
    expect(resultado).toBe(200);
});

