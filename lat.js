const prompt = require ("prompt-sync") ();

let angka1 = parseFloat(prompt("Masukan angka 1 : "));
let angka2 = parseFloat(prompt("Masukan angka 2 : "));
console.log('+,-,*,/ :')
let operasi = prompt('Masukan operasi : ')

const hitung=() => {

if (operasi === "+"){
    let hasil = angka1 + angka2;
    console.log(`hasil operasi ${angka1} dengan ${angka2} adalah ${hasil}`)
    return hasil;

} else if (operasi === "-"){
    let hasil = angka1 - angka2;
    console.log(`Hasil operasi pengurangan ${angka1} dengan ${angka2} adalah ${hasil}`)
    return hasil;
} else if (operasi === "*"){
    let hasil = angka1 * angka2;
    console.log(`Hasil operasi perkalian ${angka1} dengan ${angka2} adalah ${hasil}`)
    return hasil;
} else if (operasi === "/"){
    let hasil = angka1 / angka2;
    console.log(`Hasil operasi pembagian ${angka1} dengan ${angka2} adalah ${hasil}`)
    return hasil;
}
}





