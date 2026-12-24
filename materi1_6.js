let produk;
let jumlah_dibeli_pelanggan;

const pelanggan = {
    nama : "Paul David Djukardi",
    id : "0012026",
    status_data_member: null
};

pelanggan["status_data_member"] = 0

// array of object
produk = [
    {
        nama_produk : "keju",
        harga : 6000,
        stok : 10,
        kategori: "makanan"

    },
    {
        nama_produk : "roti",
        harga : 7000,
        stok : 15,
        kategori: "makanan"

    },
    {
        nama_produk : "roti",
        harga : 15000,
        stok : 20,
        kategori: "minuman"

    }
];

jumlah_dibeli_pelanggan = "5";


keranjang_pelanggan = [
    {
        nama: pelanggan["nama"],
        id: parseInt(pelanggan["id"]),
        barang_dibeli : {
            barang1 : {
                barang : produk[0].nama_produk,
                harga : produk[0].harga,
                jumlah_beli : parseInt(jumlah_dibeli_pelanggan),
                subtotal: parseInt(jumlah_dibeli_pelanggan) * produk[0].harga
            },
            barang2 : {
                barang : produk[2].nama_produk,
                harga : produk[2].harga,
                jumlah_beli : parseInt(jumlah_dibeli_pelanggan),
                subtotal: parseInt(jumlah_dibeli_pelanggan) * produk[2].harga
            },
        },
        total_belanja : {
            total: (parseInt(jumlah_dibeli_pelanggan) * produk[0].harga) + (parseInt(jumlah_dibeli_pelanggan) * produk[2].harga)  
        }
    }
];

produk[0].stok = produk[0].stok - keranjang_pelanggan[0].barang_dibeli.barang1.jumlah_beli ;
produk[2].stok = produk[2].stok - keranjang_pelanggan[0].barang_dibeli.barang2.jumlah_beli ; 

const transaksi = {
    id_transaksi : parseInt(pelanggan["id"]) + "000001", // id transasaksi ditambah 1 transaski pertama
    pelanggan: keranjang_pelanggan[0].nama,
    total_barang: keranjang_pelanggan[0].barang_dibeli.barang1.jumlah_beli + keranjang_pelanggan[0].barang_dibeli.barang2.jumlah_beli,
    total_belanja: keranjang_pelanggan[0].total_belanja.total,
    metode_pembayaran: "Cash",
    member: Boolean(pelanggan["status_data_member"])

};
console.table(transaksi);

const struk_pembelian = `
===== STRUK PEMBELIAN =====
id transaksi:\t${transaksi["id_transaksi"]}
nama pelanggan:\t${transaksi["pelanggan"]}
total barang dibeli [${transaksi["total_barang"]}]:
Rincian:
[1]. ${keranjang_pelanggan[0].barang_dibeli.barang1.barang} [${keranjang_pelanggan[0].barang_dibeli.barang1.jumlah_beli}] = ${keranjang_pelanggan[0].barang_dibeli.barang1.subtotal}
[2]. ${keranjang_pelanggan[0].barang_dibeli.barang2.barang} [${keranjang_pelanggan[0].barang_dibeli.barang2.jumlah_beli}] = ${keranjang_pelanggan[0].barang_dibeli.barang2.subtotal}
============================
total bayar:\t${transaksi["total_belanja"]}
metode pembayaran:\t${transaksi["metode_pembayaran"]}
member:\t${transaksi["member"]}
`

console.log(struk_pembelian)