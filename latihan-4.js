const prompt = require ("prompt-sync") ();

const luasLingkaran = (r) => 3.14 * r * r;
let r = parseFloat(prompt('Masukan jari-jari (r) '));

console.log(`Luas Lingkaran adalah: ${luasLingkaran(r)}`);