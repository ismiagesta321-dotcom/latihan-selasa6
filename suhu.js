const fahrenheit = (a) => 9/5 * a + 32;
const kelvin =(a) => a + 273;
const reamur = (a) => 4/5 * a;


const hitung = () => {
    let a = parseFloat(document.getElementById('celcius').value);
    let op = document.getElementById('Jenis suhu').value;
    let hasil;

    if (op === "f") hasil = fahrenheit (a);
    else if (op === "k") hasil = kelvin (a,b);
    else if (op === "r") hasil = reamur (a,b);
    else hasil ='operator tidak valid';

    document.getElementById('hasil').textContent=`Hasil: ${hasil}`;
}
