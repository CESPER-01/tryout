/**
 * 
 * 
 * Buatlah  sebuah logik menggunakan FUNCTION untk menghitung luas segitiga 
 * dengan nilai dibawah ini
 * 
 * 
 */

const alas = 10;
const tinggi = 30;

function hitungLuasSegitiga(alas, tinggi) {
    const luas = (alas * tinggi) / 2;
    console.log(`Luas segitiga: ${luas}`);
    return luas;
}


function hitungKelilingSegitiga(sisi) {
    const keliling = sisi * 3;
    console.log(`Keliling segitiga: ${keliling}`);
    return keliling;
}


hitungLuasSegitiga(alas, tinggi);
hitungKelilingSegitiga(alas); 


