/**
 * 
 * Buatlah sebuah logika untuk menampilkan jam buka toko secara otomatis
 * 
 * Jika nilai kurang dari 79 maka score adalah D
 * Jika nilai 70-80 maka score adalah C
 * Jika nilai 81-90 maka score adalah B
 * Jika nilai 91-100 maka score adalah A
 * 
 * 
 */

const nilai = 68;
function cekNilai(nilai) {
  if (nilai < 70) {
    console.log(`Nilai: ${nilai}, D`);
  } else if (nilai >= 70 && nilai <= 80) {
    console.log(`Nilai: ${nilai}, C`);
  } else if (nilai >= 81 && nilai <= 90) {
    console.log(`Nilai: ${nilai}, B`);
  } else if (nilai >= 91 && nilai <= 100) {
    console.log(`Nilai: ${nilai}, A`);
  } else {
    console.log(`Nilai: ${nilai}, Tidak valid`);
  }
}


cekNilai(nilai);



;

