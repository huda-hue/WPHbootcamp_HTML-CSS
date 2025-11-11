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
// akses properti objek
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

let fruit = prompt("Which fruit to buy?", "apple"); // ini masih agak bingung, "apple" di situ maksudnya apa
let bag = {
  [fruit]: 5,
};
console.log(bag.apple); // 5 jika fruit="apple"

console.log("3. --Property value shorthand");
function makeUser(name, age) {
  return {
    name,
    age,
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

