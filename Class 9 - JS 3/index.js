/*
=============================
    1. OBJEK
=============================
*/

console.log(
  "=== objek : struktur yang digunakan untuk menyimpan data yang memiliki key dan entitas yang lebih kompleks"
);
console.log(
  "objek dibuat menggunakan kurung kurawal {} dan berisi key:'value'. Key bisa berupa property name dan value bisa berupa apa saja"
);

console.log(
  "1. --literal & properti : kita dapat langsung memasukkan key:'value' ke dalam {}"
);

let user1 = {
  nama: "John", // ini properti 1, berisi kunci nama menyimpan nilai 'John'
  age: 30, // ini properti 2, berisi kunci age menyimpan nilai 30
  isAdmin: true,
  "like birds": false,
};
// akses properti objek -> bisa pakai 'dot' atau 'square bracket'
console.log("mengakses properti objek bisa memakai 'dot'.");
console.log(user1.nama);
console.log(user1.age);
console.log(user1.isAdmin);
console.log(user1["like birds"]); // memanggilnya menggunakan square bracket
// menghapus properti objek
console.log("menghapus properti objek pakai 'delete'");
console.log(delete user1.age);
console.log(user1.age); // sudah terhapus properti age-nya

// menggunakan variabel untuk akses properti
let key = "like birds";
console.log(user1[key]);

// let fruit = prompt("Which fruit to buy?", "apple"); // ini masih agak bingung, "apple" di situ maksudnya apa
let fruit;
let bag = {
  [fruit]: 5,
};
console.log(bag.apple); // 5 jika fruit="apple"

console.log("3. --Property value shorthand");
function makeUser(name, age) {
  return {
    name, // sama dengan name: name
    age, // sama dengan age: age
  };
}
let user = makeUser("John", 30);
console.log(user.name); // John
// fungsi tersebut mengembalikan objek

console.log("4. --Batasan nama properti");
console.log(
  "tidak seperti variabel, nama properti pada objek tidak memiliki batasan terkait dengan kata-kata yang dipesan dalam bahasa seperti 'for','let','return'"
);
let obj = {
  for: 1,
  let: 2,
  return: 3,
};
console.log(obj.for + obj.let + obj.return);

// operator "in" digunakan untuk memeriksa apakah suatu properti berada di dalam objek?
let user5 = { name: "Huda", age: 25 };
console.log("age" in user); // true
console.log("whaiiihi" in user); // false

// Looping dengan "for..in" (iterasi semua kunci (key) dalam objek)
let user6 = {
  name: "Huda",
  age: 25,
  isAdmin: true,
};
for (let key in user) {
  console.log(key); // name, age, isAdmin
  console.log(user[key]); // Huda, 25, true
}

// CONTOH SENDIRI
let namaPengajarSW = {
  matematika: ["siwi", "bahrul", "huda"],
  kimia: ["ET", "ovi"],
  biologi: ["AF", "tika"],
};
console.log(namaPengajarSW.matematika);
for (let x in namaPengajarSW) {
  console.log(x);
}

/* 
  perbedaan objek dan tipe data primitif adalah ketika mereka dicopy
  maka objek dicopy by reference (alamat memori) sedangkan yang lain tidak.
  konsekuensi dari copy by reference ini adalah jika variabel hasil copy-an nya dirubah isinya,
  maka objek awal juga akan berubah.
*/
let user10 = { name: "huda" };
console.log(user10.name); // huda
let admin1 = user10;
admin1.name = "veni";
console.log(user10.name); // veni

// let a10 = {};
// let b10 = a10;
// console.log(a10 == b); // true
// console.log(a10 === b); // true

// let a11 = {};
// let b11 = {};
// console.log(a11 == b11); // false
// console.log(a11 === b11); //

/*
  const objek bisa dimodifikasi: 
  meskipun objek dideklarasi dengan const, kita masih bisa memodifikasi properti di dalamnya.
  const hanya mencegah kita untuk mengganti referensi objek, tetapi tidak mencegah kita untuk memodifikasi
  isi dari objek tersebut.
*/
const user12 = {
  name: "john",
};
user12.name = "pete";
console.log(user12.name); // pete

/*
  cloning & mergin objek dengan objek.assign()
  untuk membuat salinan objek, ktia bisa menggunakan object.assign. Ini mirip seperti .append() di Python
*/
// menggunakan looping
let user13 = {
  name: "huda",
  age: 25,
  nativeLanguage: "Python",
};
let clone = {}; // objek kosong yang akan dimasuki isi objek
for (let key in user13) {
  clone[key] = user13[key];
}
console.log(clone);
// menggunakan object.assign
let clone1 = Object.assign({}, user13);
console.log(clone1);

// CONTOH SENDIRI
const namaV = "veni";
const ageV = 26;
const foodV = "Ayam Suwir";
const identitasVeni = { name: "", age: 0, food: "" };
identitasVeni.name = namaV;
identitasVeni.age = ageV;
identitasVeni.food = foodV;
console.log(identitasVeni);
// pakai looping
const ktpVeni = {};
for (let key in identitasVeni) {
  ktpVeni[key] = identitasVeni[key];
}
console.log(ktpVeni);
// pakai object.assign
let ktpVeni1 = Object.assign({}, identitasVeni);
console.log(ktpVeni1);

/*
  menggabungkan dua objek dengan object.assign
*/
let user14 = { name: "jona" };
let permissions1 = { canView: true };
let permissions2 = { canEdit: true };
Object.assign(user14, permissions1, permissions2);
console.log(user14);
// jika properti dengan nama yang sama sudah ada, Object.assign akan meng-override
Object.assign(user14, { name: "wow" });
console.log(user14);

/*
  nested cloning (deep cloning)
*/

let user20 = {
  name: "Huda",
  sizes: {
    height: 182,
    width: 50,
  },
};
let clone20 = structuredClone(user20);
console.log(clone20);

let clone20_1 = Object.assign({}, user20);
console.log(clone20_1);

// untuk membuat cloningan bisa pakai object.assign maupun structuredClone

/*
  object method and this
*/

// Method : fungsi yang merupakan properti suatu object
let user21 = {
  name: "veni",
  age: 26,
};
user21.sayHi = function () {
  console.log("Hai!");
};
// memasukkan properti berupa fungsi ekspresi ke dalam object user21
console.log(user21); // mengecek bahwa fungsi tersebut sudah masuk ke dalam object
user21.sayHi(); // memanggil fungsi tersebut

/*
  OOP (Object Oriented Programming) : konsep yang membantu dalam mengorganisir kode berdasarkan entitas
  yang memiliki perilaku (aksi) tertentu.
*/
// Metode Shorthand
let user22 = {
  // dengan shorthand
  sayHi() {
    console.log("hello!");
  },
  // bedanya di sini kita bisa hilangkan kata "function" dan langsung tulis sayHi().
};
/* "this" dalam methods
biasanya, method dalam suatu object perlu mengakses informasi yang disimpan dalam objek tersebut
untuk melakukan aksi. Untuk mengakses objek itu sendiri, method dapat menggunakan keyword "this".
Nilai dari "this" adalah object sebelum titik, yaitu nama object yang digunakan untuk memanggil method.
*/
let user23 = {
  name: "Huda",
  age: 25,
  // shorthand
  sayHi() {
    console.log(`ini ${this.name} yang berumur ${this.age} tahun.`);
  },
};
user23.sayHi();
/* "this" tidak terikat (independen)
di javascript, keyword "this" berperilaku berbeda dibanding dengan banyak bahasa pemrogramman lain. "this"
bisa digunakan di mana saja dalam function, bahkan jika itu bukan method dari object.
Nilai dari "this" dievaluasi selama runtime, tergantung pada konteks pemanggilan.
*/
let user24 = { name: "Huda" };
let admin24 = { name: "veni" };
// posisi function ada di luar, "this" di sini bisa memanggil properti objek manapun
function sayHi() {
  console.log(this.name);
}
// menggunakan function yang sama dalam dua objek
user24.f = sayHi;
admin24.f = sayHi;

user24.f(); // Huda (this == user24)
admin24.f(); // veni (this == admin24)

/* Arrow functions tidak memiliki "this"
fungsi ini spesial karena tidak memiliki "this" mereka sendiri. Jika kita merujuk "this" dari dalam
arrow function, itu akan diambil dari function "normal" luar.
*/
let user25 = {
  firstName: "Lestari",
  // shorthand
  sayHi() {
    let arrow = () => console.log(this.firstName);
    arrow();
  },
};
user25.sayHi(); // Lestari

/*
RINGKASASAN
1. function yang disimpan dalam properti object disebut "method"
2. method yang memungkinkan object untuk "bertindak" seperti object.doSomething().
3. method dapat merujuk objek menggunakan "this".
4. nilai "this" ditentukan pada saat runtime.
5. arrow function tidak memiliki "this" mereka sendiri, mereka mengambil "this" dari konteks luar.
*/

/*
  Constructor, operator "new"
ketika kita bekerja dengan objek di JS, kita sering kali perlu membuat banyak objek yang serupa,
seperti beberapa pengguna (user) atau item menu. Untuk menangani kebutuhan ini, kita bisa menggunakan
constructor functions dan operator "new".
*/
/* Ciri-ciri fungsi konstruktor:
1. Nama fungsi diawali dengan huruf kapital
2. Fungsi ini biasanya dijalankan dengan operator "new"
*/
function User26(name) {
  this.name = name;
  this.isAdmin = false;
}
let user26 = new User26("Huda");
console.log(user26.name); // Huda
console.log(user26.isAdmin); // false

/* ketika sebuah fungsi dijalankan dengan "new", beberapa hal terjadi:
1. sebuah objek kosong baru dibuat dan di-assign ke "this".
2. body dari fungsi tersebut dieksekusi. Biasanya, ini akan memodifikasi "this" dan menambahkan
  properti baru ke dalamnya.
3. nilai dari "this" dikembalikan.
Dengan kata lain, new User(..) melakukan sesuatu seperti ini:

function User(name) {
  // this = {}; (implicitly)
  // menambahkan properti ke this
  this.name = name;
  this.isAdmin = false;
  // return this; (implicitly)
}

jadi, let user = new User("Jack") memberikan hasil yang sama seperti:

let user = {
  nama: "Jack",
  isAdmin: false
};

dengan constructor function, kita dapat membuat banyak objek serupa dengan lebih mudah dan ringkas.
*/
/* -- COBA SENDIRI -- */
function Object1(name, age, hobby, occupation, dreaming) {
  (this.name = name),
    (this.age = age),
    (this.hobby = hobby),
    (this.occupation = occupation),
    (this.dreaming = dreaming);
}
let aboutMe = new Object1(
  "Muhammad Nurul Huda",
  25,
  "self-improving",
  "teaching mathematics",
  "math professor or programmer"
);
console.log(aboutMe);

/* new function() {..}
jika kita memiliki banyak baris kode yang semua berkaitan dengan pembuatan sebuah objek kompleks,
kita bisa membungkusnya dalam sebuah contructor function yang langsung dipanggil, seperti ini:
*/
let user27 = new (function () {
  this.name = "john";
  this.isAdmin = false;
  // kode tambahan lain
})();
/* konstruktor ini tidak bisa dipanggil lagi, karena tidak disimpan di manapun. Trik ini digunakan
untuk mengenkapsulasi kode yang membentuk satu objek tanpa penggunaan ulang di masa depan.
*/
let object2 = new (function () {
  this.name = "Muhammad Nurul Huda";
  this.hobby = "self-improving";
  this.dreaming = "discipline & diligent man";
})();
console.log(object2);

/* Return dari constructors
biasanya, constructors tidak memiliki pernyataan return. Tugas mereka adalah menulis semua hal yang
diperlukan ke dalam "this", dan itu otomatis menjadi hasil akhir.
Namun, jika ada pernyataan "return", maka aturannya sederhana:
1. jika "return" dipanggil dengan sebuah objek, maka objek tersebut dikembalikan, bukan "this".
2. jika "return" dipanggil dengan sebuah primitive, itu akan diabaikan.
*/
function BigUser() {
  this.name = "john";
  return { name: "Godzilla" }; // fungsi mengembalikan objek ini
}
console.log(new BigUser().name); // Godzilla

/* Methods dalam constructor
menggunakan constructor functions untuk membuat objek memberikan banyak fleksibilitas.
kita bisa menambahkan properti maupun methods ke dalam "this".
*/
function User28(name) {
  this.name = name;
  this.sayHi = function () {
    console.log("My name is: " + this.name);
  };
}
let john = new User28("Huda");
john.sayHi(); // My name is: Huda

/* -- CONTOH SENDIRI -- */
function User29(name, age) {
  this.name = name;
  this.age = age;
  this.sapa = function () {
    console.log(
      "Halo guys!, perkenalkan namaku " +
        this.name +
        " & berumur " +
        this.age +
        " tahun."
    );
  };
}
let huda = new User29("Huda", 25);
let veni = new User29("Veni", 26);
huda.sapa();
veni.sapa();

/* RINGKASAN
1. Constructor functions / constructors adalah fungsi biasa, tetapi ada kesepakatan umum untuk
menamainya dengan huruf kapital di awal.
2. Constructors sebaiknya hanya dipanggil menggunakan "new". Pemanggilan semacam itu menyiratkan
pembuatan objek kosong "this" di awal dan mengembalikan objek tersebut setelah diisi.
3. Kita dapat menggunakan constructors untuk membuat banyak objek serupa.

JS menyediakan constructors untuk banyak objek bawaan, seperti "Date" untuk "tanggal", "Set" untuk "kumpulan data",
dan lainnya.
*/

let key1 = "firstName";
let user30 = {
  firstName: "hue",
};
let user31 = null;
console.log(user30?.[key1]); // hue
// console.log(user31[key1]); // error karena membaca null. ini terjadi jika tidak pakai ?.
console.log(user31?.[key1]); // undefined

/*

*/
let str = "HaI";
console.log(str.toUpperCase()); // "HAI"
console.log(str.toLowerCase());

let pi = 3.14159;
console.log(pi.toFixed(2)); // 3.14

/*
  ARRAY
  
  lebih cocok untuk data terurut
*/

// dua cara membuat array kosong
let arr1 = new Array();
let arr2 = [];

let fruits = ["apple", "orange", "plum"]; // plum = prem, buah prem

// mengakses dan mengelola elemen array
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}

// array dapat menyimpan elemen dari data apapun, termasuk objek dan fungsi
let arr3 = [
  "apple",
  { name: "Huda" },
  true,
  function () {
    console.log("hai");
  },
];
console.log(arr3[1].name); // mengakses objek dari dalam array
arr3[3](); // mengakses fungsi dari dalam array

// trailing comma: array seperti objek, dapat diakhiri dengan koma

// mengakses elemen terakhir dengan 'at'
console.log(fruits.at(-1)); // plum
console.log(fruits.at(-2)); // orange

/* metode pop/push, shift/unshift
array mendukung penambahan atau penghapusan elemen
*/
let pL = ["Python", "C", "C++", "JavaScript"];

// 1. pop : menghapus elemen terakhir dari array dan mengembalikannya
pL.pop(); // menghapus JavaScript
console.log(pL);

// 2. push : menambahkan elemen ke akhir array
pL.push("JS");
console.log(pL);

// 3. shift : menghapus elemen pertama dari array dan mengembalikannya
pL.shift();
console.log(pL);

// 4. unshift : menambahkan elemen di awal array.
pL.unshift("python");
console.log(pL);
