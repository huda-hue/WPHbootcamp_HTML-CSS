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

// operator nullish coalescing (??) : mengambil nilai pertama yang terdefinisi
let x;
console.log(x ?? "waktu"); // "waktu"

// Precedence antara ?? dan || adalah sama. Tetapi, kalah dengan *
let height = null;
let width = null;
// masih menggunakan tanda kurung
let area = (height ?? 100) * (width ?? 50);
console.log(area); // 5000

// tanpa tanda kurung
let area1 = height ?? 100 * width ?? 50;
//console.log(area1);

// operator nullish coalescing menyediakan cara singkat untuk memilih nilai "terdefinisi" pertama dari daftar.
// ini digunakan untuk menetapkan nilai default ke variabel.
// set height=100, jika height adalah null atau undefined
height = height ?? 100;
// operator ?? punya priority yang sangat rendah, hanya sedikit lebih tinggi dari ? dan *,
// jadi pertimbangkan penggunaan tanda kurung saat menggunakannya.


// --------------------------------------------
// LOOP
// --------------------------------------------

// "while"
// template:
// while (condition) {
// 		kode
//		loop body
// }
console.log("while looping");
let i = 0;
while (i<3) {
	console.log(i);
	i++;
}
// 0, 1, 2

let j = 3;
while (j) {
	console.log(j);
	j--;
}

let k = 10;
while (k) console.log(k--);

//while (true) {
	// infinite loop
//}

// "do-while"
// mengerjakan satu kode body dulu baru mulai looping. Selama kondisi dianggap truthy, akan terus dieksekusi
// template:
// do {
// 	loop body
// } while (condition);
console.log("do-while looping");
let i1 = 0;
do {
	console.log(i1);
	i1++;
} while (i1<3);

// "for"
// paling umum digunakan, karena jelas batasan iterasi dan rule pertambahannya
// template:
// for (begin; condition; step) {
// 	loop body	
// }
console.log("for looping");
for (let i = 0; i < 3; i++) {
	console.log(i);
}

for (let i = 1; i < 10; i++) console.log(i);

// dalam hal ini, tidak terjadi error ketika menggunakan iterasi i di dua loop
// karena sifatnya deklarasi variabel inline. Selain itu, variabel i tidak bisa di panggil di luar loop

// menghilangkan bagian for
// deklarasi variabel i2 secara global scope
let i2 = 12;
for (; i2 > 0; i2--) console.log(i2);
let i3 = 10;
for (; i3 < 20;) console.log(i3++);
// loop identik yang menghilangkan semua kondisi dan mengakibatkan terbentuknya infinite LOOP
// for (;;) {}


// -----------------------------
// BREAK & CONTINUE
// -----------------------------

// break : memaksa keluar dari loop
let sum = 0;
while (sum < 100) {
	if (sum == 5) break;
	console.log('sum :>> ',sum);
	sum++;
}

// continue : menghentikan iterasi saat ini dan memaksa untuk memulai yang baru
for (let i = 0; i < 10; i++) {
	if (i % 2 == 0) {
		continue;
	}
	console.log(i);
}
for (let i = 0; i < 10; i++) {
	if (i%2 != 0) {
		continue;
	}
	console.log(i);
}

// neasted loop
outer: for (let i = 0; i < 3; i++) {
	for (let j = 0; j < 3; j++) {
		if (i == 1 && j == 1) break outer; // langsung keluar dari label outer
		console.log(`Value at coords (${i},${j})`);
	}
}
// outer adalah label untuk kode program tersebut.
console.log('Done!');

outer1: for (let i = 0; i < 3; i++) {
	for (let j = 0; j < 3; j++) {
		if (i == 1 && j == 1) break; // hanya keluar dari loop j
		console.log(`Value at coords1 (${i},${j})`);
	}
}
console.log('Done!');

outer2: for (let i = 0; i < 3; i++) {
	for (let j = 0; j < 3; j++) {
		if (i == 1 && j == 1) continue outer2;
		console.log(`Value at coords2 (${i},${j})`);
	}
}
console.log('Done!');

// dalam hal ini, break di outer1 dan continue outer2 menghasilkan output yang sama

let count = 0;
while (true) {
	count++;
	if (count == 5) {
		break;
	}
}


// ---------------------------------------
// SWITCH CASE
// ---------------------------------------

// mirip if else tapi lebih terstruktur dan mudah dibaca
// membandingkan nilai dengan case yang cocok
// template:
// swicth (expression) {
//		case value1:
//			kode dieksekusi jika expression === value1
//			[break];
//		case value2:
//			kode dieksekusi jika expression === value2
//			[break];
//		default:
//			kode dieksekusi jika tidak ada kasus yang cocok
// }

// jika [break] dihilangkan, eksekusi akan terus berlanjut ke kasus berikutnya (disebut "fall-through")
// eksistensi 'default' hanya opsional, kayak 'else'

// contoh dengan break:
let a = 2 + 2;
switch (a) {
	case 3:
		console.log('terlalu kecil');
		break;
	case 4:
		console.log('tepat!');
		break;
	case 5:
		console.log('terlalu besar');
		break;
	default:
		console.log('tidak diketahui nilai tersebut');
}

// contoh tanpa break:
let b = 3 + 4;
switch (b) {
	case 6:
		console.log('terlalu kecil');
	case 7:
		console.log('tepat');
	case 8:
		console.log('terlalu besar, tetapi tercetak');
	default:
		console.log('tercetak juga');
}

// tanpa break, jika sudah dapat yang cocok, maka case setelahnya (juga default) akan juga dieksekusi

let c = "23";
let d = Number(c);
console.log(typeof(c));
console.log(typeof(d));

let a1 = '12';
let b1 = 0;

switch (Number(a1)) {
	case b1+12:
		console.log('ini dijalankan karena Number(a1) sama dengan b1+12');
}
// kalo case nya cuma satu, tanpa break juga tidak masalah

// kadang-kadang kita ingin beberapa kasus yang dapat menjalankan kode yang sama. Ini bisa dilakukan dengan
// mengelompokkan beberapa case tanpa break di antaranya.
let a2 = 3;
switch (a2) {
	case 4:
		console.log('Benar!');
		break;
	case 3:
	case 5:
		console.log('Salah!');
		console.log('Mengapa tidak belajar matematika lagi?');
		break;
	default:
		console.log('hasilnya aneh. Benar-benar.');
}

// pentingnya tipe data dalam switch: pemeriksaan kesetaraan dalam switch menggunakan strict equality (===). Artinya,
// nilai dan tipe data harus sama untuk dianggap cocok.
let arg = '3'; // String
switch (arg) {
	case 0:
	case 1:
		console.log('satu atau nol');
		break;
	case 2:
		console.log('dua');
		break;
	case 3:
		console.log('tidak pernah dieksekusi'); // tidak muncul karena '3' dan 3 berbeda tipe data
		break;
	default:
		console.log('nilai tidak diketahui');
}

// membandingkan dengan if else
if (arg == 3) {
	console.log("ini menggunakan '==', sehingga kasus '3' == 3 benar");
}

let arg1 = 5; // Number
if (arg1 == '5') {
	console.log("ini menggunakan '==', sehingga kasus 5 == '5' benar");
}

console.log("'==' hanya membandingkan nilainya aja.");

// perbandingan if-else dan switch-case
// JUMLAH KONDISI : switch-case menang
// KETERBACAAN : switch-case menang
// EKSPRESI KOMPLEKS : if-else menang
// FALL-THROUGH : jelas switch-case yang menang

// --------------------------------------------
// FUNCTION
// --------------------------------------------

// fungsi : "building blocks" utama dalam js. Membantu dalam menulis kode yang akan dipangil berkali-kali tanpa
// pengulangan (menghindari duplikasi)

// deklarasi fungsi
function showMessage() {
	console.log('Halo semua');
}
// memanggil fungsi
showMessage();

// "local variable" : jenis variable yang dideklarasikan di dalam fungsi.
function showMessage1() {
	let message1 = "hello, i'm javascript!"; // local variable
	console.log(message1);
}
showMessage1(); // menampilkan "hello, i'm javascript"
// console.log(message1); // error karena let message1 tidak dapat dipanggil di luar fungsi, kalo var bisa

// "global variable (outer variable)" : jenis variabel yang dideklarasikan di luar fungsi dapat setiap fungsi dapat
// memanggilnya di dari dalam.
let userName = 'John';
function showMessage2() {
	let message2 = 'hello, ' + userName; // mengakses variabel global
	console.log(message2);
}
showMessage2(); 

// fungsi dapat mengubah nilai outer variable di dalam
function showMessage3() {
	userName = 'Huda'; // mengubah nilai variabel outer
	let message3 = 'hello, ' + userName;
	console.log(message3);
}
console.log(userName); // 'John' karena manggilnya sebelum showMessage3() dipanggil (belum berubah)
showMessage3();
console.log(userName); // 'Huda' setelah dirubah di dalam fungsi showMessage3()
console.log("ternyata global variable yang dirubah nilainya di dalam fungsi showMessage3(), akan tetap berubah secara global (tidak hanya di dalam fungsi tersebut saja)");

// lihat baik-baik bedanya
function showMessage4() {
	let userName = 'Veni'; // deklarasi variabel lokal dengan nama yang sama dengan variable outer sebelumnya
	let message4 = 'hello, ' + userName; // hello, Veni
	console.log(message4);
}
showMessage4();
console.log(userName); // 'Huda', variabel global tidak berubah


// "parameter" : variabel yang dideklarasikan dalam tanda kurung pada deklarasi fungsi
function showMessage5(from, teks) {
	console.log(from + ': ' + teks);
}
showMessage5('Huda', 'Hello ki!'); // menampilkan "Huda: Hello ki!"
showMessage5('Kiki', 'Hai da!'); // menampilkan "Kiki: Hai da!"

// "default values" : jika fungsi dipanggil tanpa argumen, nilai parameter akan menjadi undefined.
// dapat ditetapkan nilai default untuk parameter menggunakan tanda '='.
function showMessage6(from, teks='no text given') {
	console.log(from + ': ' + teks);
}
showMessage6('Huda'); // menampiilkan "Huda: no text given"

// "return value" : fungsi dapat mengembalikan nilai ke kode yang memanggilnya menggunakan direktif return.
function sum1(a,b) {
	return a+b;
}
let result = sum1(1,2);
console.log(result);

function checkAge(age) {
	if (age >= 18) {
		return true;
	} else {
		return false;
	}
}
let age = 17;
if (checkAge(age)) {
	console.log('Access granted');
} else {
	console.log('Access denied');
}
// checkAge(age) dalam hal ini mengembalikan nilai false, sehingga pasti yang akan dieksekusi adalah 'Access denied'

// menampilkan angka prima yang kurang dari n dan total banyaknya ada berapa
function isPrime(m) {
	for (let i = 2; i < m; i++) {
		if (m%i == 0) return false;
	}
	return true;
}
function showPrimes(n) {
	count = 0;
	for (let i = 2; i <= n; i++) {
		if (!isPrime(i)) continue; // yang bukan prima diabaikan
		console.log(i); // menampilkan yang true bilangan prima
		count++;
	}
	console.log(`Total: ${count} bilangan prima`);
}
showPrimes(100);

// "ekspresi fungsi"
let sayHi = function() {
	console.log("hello");
};
// +++
// membuat deklarasi fungsi
function sayHi1() {
	console.log("hello");
}
// menyalin fungsi
let func = sayHi1; // setelah sayHi1 tidak ada kurung berarti func akan merepresentasikan suatu fungsi juga yg sama persis dengan sayHi1
// memanggil keduanya
func();
sayHi1();
// kedua fungsi masih berfungsi

// lihat bedanya dengan ini
let func1 = sayHi1(); // tanda kurung setelah sayHi1 mengakibatkan func akan merepresentasikan nilai balik fungsi sayHi1.
// sehingga func bentuknya bukan fungsi tetapi suatu nilai biasa.

// "callback function"
// contoh dengan deklarasi fungsi
function ask1(question, yes, no) {
	if (true) yes();
	else no();
}
function showOk() {
	console.log("you agreed.");
}
function showCancel() {
	console.log("you canceled the execution.");
}
// penggunaan: fungsi showOK, showCancel diteruskan sebagai argumen ke ask
ask1("Do you agree?", showOk, showCancel);

// menggunakan ekspresi fungsi
function ask2(question, yes, no) {
	if (true) yes();
	else no();
}
ask2("Do you agree?", function() {console.log("you agreed.");}, function() {console.log("you canceled the execution.");});

// perbedaan deklarasi fungsi dan ekspresi fungsi
//1. deklarasi fungsi dapat dipanggil sebelum atau setelah kode deklarasi fungsi dibuat, sedangkan ekspresi fungsi harus ditulis
// 	sebelum dia dipanggil
//2. fungsi adalah nilai dan dapat diperlakukan seperti nilai lainnya: disalin, diteruskan sebagai argumen, dll.


// "Arrow function" : cara lain yang sangat sederhana dan ringkas untuk membuat fungsi, yang sering kali lebih baik daripada
// ekspresi fungsi.
// template:
// let func = (arg1, arg2, ..., argN) => expression;
// itu adalah versi pendek dari
// let func = function (arg1, arg2, ..., argN) {
	// return expression;
// }
let sum3 = (a,b) => a + b;
console.log(sum3(1,2));
// (a,b) => a+b, fungsi sum3 menerima dua argumen bernama a dan b. Saat dieksekusi, fungsi ini mengevaluasi
// ekspresi a+b dan mengembalikan hasilnya.

// jika hanya memiliki 1 argumen, tanda kurung boleh dihilangkan, membuatnya lebih singkat.
let double1 = n => n*2;
console.log(double1(4));

// jika tidak ada argumen, tanda kurung kosong tetap harus ada.
let sayHi2 = () => console.log("halo!");
sayHi2();

// arrow functions dapat digunakan dengan cara yang sama seperti ekspresi fungsi. Contohnya untuk secara dinamis membuat fungsi.
let age4 = 5;
let welcome = (age < 18) ?
	() => console.log('Hello!') : // if
	() => console.log('Greetings!'); // else
welcome(); // output: Hello!

// arrow functions multiline : kalo isi functionnya agak banyak (kompleks)
let sum4 = (a,b) => {
	let result = a + b;
	return result; // jika pakai kurung kurawal, wajib juga pakai return
};
console.log(sum4(1,23));

// callback function dengan arrow functions
function ask5(question, yes, no) {
	if (true) yes();
	else no();
}
ask5(
	"Do you agree?",
	() => console.log("you agreed."),
	() => console.log("you canceled the execution.")
);

// KEUNGGULAN & PENGGUNAAN
// Arrow functions sangat berguna untuk tindakan sederhana, terutama untuk satu baris (one-liners). Mereka datang dalam dua bentuk:
// 1. Tanpa kurung kurawal: (...args) => expression +++ sisi kanan adalah ekspresi (fungsi mengevaluasinya dan mengembalikan hasilnya).
//		Tanda kurung dapat dihilangkan jika hanya ada satu argimen.
// 2. Dengan kurung kurawal: (...args) => { body } +++ kurung kurawal memungkinkan kita menulis beberapa pernyataan di dalam fungsi,
// 		tetapi kita memerlukan return eksplisit untuk mengembalikan sesuatu.