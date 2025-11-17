// JSON.stringify : sebuah metode untuk mengoversi objek javascript menjadi string JSON, supaya mudah disimpan / dikirim ke server
// 

let student = {
  name: "huda",
  age: 25,
  isAdmin: false,
  courses: ["html", "css", "js"],
};
let json = JSON.stringify(student);

console.log(typeof json);
console.log(json);


// mengabaikan dan mengubah properti: replacer
