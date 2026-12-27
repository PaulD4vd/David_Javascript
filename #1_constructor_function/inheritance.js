// dalam constructor kita bisa buat property yang berisi value ataupun function 
// kita bisa memanggil constructor lain yang akan mewarisi semua property dalam constructur tempat dia dipanggil 
// pakek NamaConsctructor.call(this.parameter)

function Pekerja(nama_depan) {
    this.nama_depan = nama_depan;
    this.say_hello = (nama) => console.log(`Halo ${nama}, nama ku adalah ${this.nama_depan}`);

    // lihat disini gak ada properti nama belakang
}

function Manager(nama_depan, nama_belakang) {
    this.nama_belakang = nama_belakang;
    Pekerja.call(this, nama_depan); // construct manager akan mewarisi properti yang sama dengan pekerja ditambah properti baru
}

function Bos(nama_depan, nama_tengah, nama_belakang) {
    this.nama_tengah = nama_tengah;
    Manager.call(this, nama_depan, nama_belakang)
}

const eko = new Pekerja("Eko");
console.log(eko);
eko.say_hello("Anton");

const anton = new Manager("Anton", "Kurniawan");
console.log(anton);
anton.say_hello("Eja");

const eja = new Bos("Reza", "Firenze", "Deauditore");
console.log(eja);
eja.say_hello("Eko");

