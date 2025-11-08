// operator OR
console.log(true || true);
console.log(true || false);
console.log(false || true);
console.log(false || false);

console.log(1 || 0); // 1
console.log(null || 1); // 1
console.log(null || 0 || 1); // 1
console.log(undefined || null || 1); // 1
console.log(null || 0 || undefined); // undefined
console.log(null || undefined || 0); // 0
console.log(null || 0); // 0

console.log(true || "not printed"); // true
console.log(false || "not printed"); // "not printed"

// operator AND
console.log(true && true); // true
console.log(true && false); // false
console.log(false && true); // false
console.log(false && false); // false

console.log(null && 1); // null
console.log(null && 0); // null
console.log(undefined && 1); // undefined
console.log(undefined && 0); // undefined
console.log(1 && null); // null
console.log(1 && undefined); // undefined
console.log(0 && null); // 0
console.log(0 && undefined); // 0
// jika semua operand bernilai true, maka diambil nilai terakhir
console.log(1 && 5); // 5

// precedence operator && lebih tinggi dibanding ||
console.log(true && false || true && false); // false


// operator NOT (!) : mengembalikan nilai yang berkebalikan dari operandnya.
console.log(!true); // false

// operasi NOT ganda (!!) : digunakan untuk mengonversi tipe boolean
console.log(!!1); // true
console.log(!!null); // false

// Precedence NOT selalu paling tinggi di antara semua operator logika, makanya
// NOT selalu dikerjakan dulu sebelum AND dan OR. 


