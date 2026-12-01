const {costoTotalCombustible} = require('../src/costoTotalCombustible');

test('combustibletotalcosto', () => {
    const resultado = costoTotalCombustible(100, 10, 25);
    expect(resultado).toBe(2860);
});

test('combustible mas impuesto', () => {
    const resultado = costoTotalCombustible(80, 10, 25);
    expect(resultado).toBe(2340);
});

test('total impuestos y combustibles ', () => {
    const resultado = costoTotalCombustible(135, 105, 25);
    expect(resultado).toBe(6240);
});

