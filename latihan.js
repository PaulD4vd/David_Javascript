const nama = "David";
const pass = "Djukardi4";

let username = prompt("Masukkan Username: ");
let password = prompt("Masukkan Password: ");

let pemilihan;
let brand;
let subproduk;
let harga;
let potongan;
let bonus;
let jumlah_blender;
let jenis_member;
let potongan_akhir;
let sub_member;

let struk_pembelian = [];

if (username == nama && password == pass) {
    alert(`Halo, selamat datang ${username}`);

    document.write(`Login berhasil. Welcome ${username}`);

    pemilihan = prompt(`===== TOKO MAS BRAM =====
    1. Philips
    2. Miyako
    0. Exit

    Masukkan Brand yang dipilih:`);

    pemilihan = parseInt(pemilihan)

    if (pemilihan == 1) {
        brand = "Philips";
        produk = prompt(`
        [1]. HR2115
        [2]. HR2221    
        [3]. HR2223`);

        produk = parseInt(produk);
        if (produk == 1) {
            subproduk = "HR2115";
            harga = 500000;
            potongan = 50000;
            bonus = "1 buah spatula mini";

        } else if (produk == 2) {
            subproduk = "HR2221";
            harga = 800000;
            potongan = 100000;
            bonus = "1 buah spatula mini dan 1 gelas ukur";

        } else if (produk == 3) {
            subproduk = "HR2223";
            harga = 1100000;
            potongan = 150000;
            bonus = "2 buah spatula mini, 1 gelas ukur, dan garansi 6 bulan"

        } else {
            alert("[!] Tipe tersebut tidak ada dalam daftar")
        }
    }
    else if (pemilihan == 2) {
       
        brand = "Miyako";
        produk = prompt(`
        [1]. BL-101 PL
        [2]. BL-152 PF    
        [3]. CH-501`);

        produk = parseInt(produk);
        if (produk == 1){
            subproduk = "BL-152 PF";
            harga = 300000;
            potongan = 30000;
            bonus = "1 buah sendok takar";

        } else if (produk == 2) {
            subproduk = "BL-101 PL";
            harga = 450000;
            potongan = 60000;
            bonus = "1 buah sendok takar dan 1 gelas ukur";

        } else if (produk == 3) {
            subproduk = "CH-501";
            harga = 600000;
            potongan = 80000;
            bonus = "2 buah sendok takar, 1 gelas ukur, dan garansi 1 tahun";

        } else {
            alert("[!] Tipe tersebut tidak ada dalam daftar")
        }
    }
    else if (pemilihan == 0){
        alert("Keluar dari program")
    }
    else {
        alert(" Brand tidak tersedia ")
    } 

    if (pemilihan == 1 || pemilihan == 2) {
        jumlah_blender = prompt("Masukkan jumlah blender");
        jenis_member = prompt("Masukkan jenis member (Gold/Silver/None): ")
        jenis_member = jenis_member.toLowerCase();
        
        if (jumlah_blender > 0) {
            if (jumlah_blender > 8) {
                potongan_akhir = potongan;
            }
            else {
                potongan_akhir = 0;
            }
        }
        else{
            alert("Jumlah blender tidak boleh kosong")
        }

        if (jenis_member == "gold") {
                potongan_member = 0.10;
        } else if (jenis_member == "silver") {
                potongan_member = 0.05;
        }
        else {
            potongan_member = 0
        }

        subtotal = (harga * jumlah_blender)
        sub_member = subtotal - (subtotal * potongan_member);
        hasil_akhir = sub_member - (potongan_akhir * jumlah_blender);

        struk_pembelian = [
            {
                nama : username,
                tipe : brand + " " + subproduk,
                jumlah : jumlah_blender,
                total_harga : hasil_akhir,
                bonus : bonus            

            }
        ];

        document.write(`
            <pre>
        ========= DATA PEMBELIAN =========

        Nama          : ${struk_pembelian[0].nama}
        Tipe          : ${struk_pembelian[0].tipe}
        Jumlah        : ${struk_pembelian[0].jumlah} Unit
        Total Harga   : Rp${struk_pembelian[0].total_harga}

        Bonus         : ${struk_pembelian[0].bonus}

        ==================================
        TERIMA KASIH
        ==================================
        </pre>
        `);

        console.table(struk_pembelian);
    };
} else {
    alert(" Username atau password salah ");

    document.write("!! Username dan Password salah !!");
    document.write("!! Login Gagal !!")
}
