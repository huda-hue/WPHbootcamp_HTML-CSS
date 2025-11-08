"use strict";

// karakter (huruf, kata, kalimat, paragraf)
let karakter = "I'm learning javascript";

// numerik (bilangan bulat, pecahan)
var angkaSepuluh = 10; // var jarang dipake karena itu sifatnya global.
let angkaSepuluhSetengah = 10.5;
console.log(angkaSepuluhSetengah);
// const bisa dimasukin tipe data manapun hanya sifatnya tetap, tidak bisa diubah
// let dan var bisa diganti
angkaSepuluhSetengah = 5.7;

// Boolean (true/false)
let isActive = true;

// Undefined : udah dideklarasi tapi tidak dimasukin nilai
// Null : udah dideklarasi dengan isinya NULL (kosong)

let dataKosong = null;
let dataTidakTerdefinisi;

let nama = "fauzi";
let profesi = "developer";
let alamat = "bandung";

console.log(`Nama saya ${nama}, saya seorang ${profesi} dari ${alamat}.`);

// objek {key-value}
let orang = {
  nama: "fauzi",
  profesi: "developer",
  alamat: "bandung",
};

console.log(orang.nama); // panggil objek nama

let namaHewan = ["kucing", "kodok", "burung"];
console.log(namaHewan[0]);

// tanpa parameter
let katakanHello = function () {
  return "Hello world!";
};

console.log(katakanHello());

// dengan parameter
let katakan_hai = function (parameter) {
  return `Selamat ${parameter}`;
};

console.log(katakan_hai("pagi"));
console.log(katakan_hai("siang"));
console.log(katakan_hai("malam"));

// Built in functions
const str = "123";
console.log(typeof str); // 'string'
const num = Number(str);
console.log(typeof num);

const hasil1 = "5" + "3";
const hasil2 = 50 ** 2;
const hasil3 = 10 % 3;

// shorthand
hasil2 = hasil2 + 2;
hasil2 += 2; // hasil2 = hasil2 + 2;
hasil2 *= 3; // hasil2 = hasil2 * 2;
hasil2++;
hasil2--;

// kondisional
// if else
// jika aku umurnya lebih dari 18 tahun, tampilkan "boleh buat ktp"
let umur = 18;
if (umur >= 18) {
  console.log("Boleh buat ktp");
} else {
  console.log("Belum boleh buat ktp");
}

// ternary operator
let statusKTP = umur >= 18 ? "Boleh buat ktp" : "Belum boleh buat ktp";
console.log(statusKTP);
