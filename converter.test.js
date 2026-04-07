const convertFCFAtoPound = require('./converter');

test('convert 1 FCFA to Pound', () => {
    expect(convertFCFAtoPound(1)).toBe(800);
});

test('convert 2 FCFA to Pound', () => {
    expect(convertFCFAtoPound(2)).toBe(1600);
});