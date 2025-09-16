const hasilBmi = (a,b) => b / a * a;

const hitung = () => {
    let a = parseFloat(document.getElementById('tinggi').value);
    let b = parseFloat(document.getElementById('berat').value);
     let hasil;

     if (hasilBmi < 18.5)
        hasil = (`Kategori BMI anda adalah Kurus`);

     else if ( 18.5 < hasilBmi < 24.9 )
         hasil = (`Kategori BMI anda adalah Ideal`);

     else if (25 < hasilBmi < 29.9 )
         hasil = (`Kategori BMI anda adalah Gendut`);

     else
         hasil = "Data Invalid";

 document.getElementById('hasil').textContent=`Hasil: ${hasil}`;
}



