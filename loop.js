let user_in;
let pass_in;

let nama_buku;
let kategori;
let terlambat;
let lanjut;
let denda;
let total_denda = 0;

let simpan_buku = {
    buku: []
};

let user = "David";
let pass = "Djukardi4";

while (true) {
    user_in = prompt("Masukkan username");
    pass_in = prompt("Masukkan password");

    if (user_in === user && pass_in === pass) {
        alert(`Selamat datang ${user_in}`);
        break;
    } else {
        alert("Username dan Password salah");
    }
}

while (true) {
    alert("Program perpustakaan");

    nama_buku = prompt("Masukkan nama buku: ");
    kategori = prompt("Masukkan kategori (fiksi/nonfiksi): ");
    terlambat = Number(prompt("Masukkan keterlambatan: "));

    if (kategori !== null && kategori !== "") {
        kategori = kategori.toLowerCase();

        if (kategori === "fiksi" || kategori === "nonfiksi") {
            if (kategori === "fiksi") {
                if (terlambat >= 1 && terlambat <=3) {
                    denda = 3000;
                } else if (terlambat >= 4 && terlambat <= 7 ) {
                    denda = 5000;                   
                } else if (terlambat > 7) {
                    denda = 9000;
                } else {
                    alert("Keterlambatan tidak valid");
                }
            }else if (kategori === "nonfiksi") {
                 if (terlambat >= 1 && terlambat <=3) {
                    denda = 2000;
                } else if (terlambat >= 4 && terlambat <= 7 ) {
                    denda = 3000;                   
                } else if (terlambat > 7) {
                    denda = 7000;
                } else {
                    alert("Keterlambatan tidak valid");
                }
            }

            simpan_buku["buku"].push({
                nama_buku: nama_buku,
                kategori: kategori,
                keterlambatan: terlambat,
                denda: denda
            });

            lanjut = prompt("Lanjut input buku lain?");

            lanjut = lanjut.toLowerCase();

            if (lanjut === "y") {
                continue;
            } else if (lanjut === "n") {
                break;
            } else {
                alert("[ERROR] Input tidak valid");
                break;
            }
            
        } else {
            alert("[ERROR] INPUT TIDAK VALID");
        }

    } else {
        alert("Kategori tidak boleh kosong");
        break;
    }
}




document.write(`<pre>
<center> RINCIAN PENGEMBALIAN BUKU 
============================================
nama_siswa : ${user}
</center>
</pre> `);
for (let i=0; i < simpan_buku["buku"].length; i++) {
    total_denda += simpan_buku["buku"][i].denda;
    document.write(`judul: ${simpan_buku["buku"][i].nama_buku} | Kategori: ${simpan_buku["buku"][i].kategori} | Denda: ${simpan_buku["buku"][i].denda}\n`);   
}
document.write(`<pre>
<center> 
============================================
total denda: ${total_denda}
</center>
</pre> `);
