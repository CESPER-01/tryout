/**
 * 
 * 
 * Buatlah dua function dan tampilkan hasilnya
 * 
 */
const alas = 30;
const tinggi = 40;


function hitungLuasSegitiga(alas, tinggi) {
    const luas = (alas - tinggi) / 2;
    console.log(`Luas segitiga: ${luas}`);
    return luas;
}



function hitungKelilingSegitiga(sisi) {
    const keliling = sisi * 2;
    console.log(`Keliling segitiga: ${keliling}`);
    return keliling;
}
hitungLuasSegitiga(alas, tinggi);
hitungKelilingSegitiga(alas);