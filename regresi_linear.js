const data_ipk = [
    { semester: 1, ipk: 3.10 },
    { semester: 2, ipk: 3.20 },
    { semester: 3, ipk: 3.15 },
    { semester: 4, ipk: 3.35 },
    { semester: 5, ipk: 3.40 },
    { semester: 6, ipk: 3.50 },
    { semester: 7, ipk: 3.45 },
    { semester: 8, ipk: 3.65 }
];

let semester_baru = 0;

function total_semester(data_ipk) {

    let total_x = 0; 

    for (let i = 0; i < data_ipk.length; i++) {
        total_x += data_ipk[i].semester;
        
    }
    return total_x;
}

function total_ipk(data_ipk) {

    let total_y = 0;

    for (let i = 0; i < data_ipk.length; i++) {

        total_y += data_ipk[i].ipk;
    }
    return total_y;
}

const rata_rata_semester = total_semester(data_ipk) / data_ipk.length;
const rata_rata_ipk =  total_ipk(data_ipk) / data_ipk.length;

function b1_pembilang(data_ipk, rata_rata_semester, rata_rata_ipk) {

    let atas = 0;

    for (let i = 0; i < data_ipk.length; i++) {
        atas += (data_ipk[i].semester - rata_rata_semester) * (data_ipk[i].ipk - rata_rata_ipk);
    }
    return atas;
}

function b1_penyebut(data_ipk, rata_rata_semester) {

    let bawah = 0;

    for (let i = 0; i < data_ipk.length; i++) {
        bawah += ((data_ipk[i].semester) - (rata_rata_semester)) ** 2;
    }

    return bawah;
}

function hitung_b1(data_ipk, rata_rata_semester, rata_rata_ipk) {
    let b1 = b1_pembilang(data_ipk, rata_rata_semester, rata_rata_ipk) / b1_penyebut(data_ipk, rata_rata_semester)

    return b1;
}

function hitung_b0(data_ipk, rata_rata_semester, rata_rata_ipk) {
    let b1 = hitung_b1(data_ipk, rata_rata_semester, rata_rata_ipk);

    let b0 = rata_rata_ipk - (b1 * rata_rata_semester);

    return b0;
}

let b1 = hitung_b1(data_ipk, rata_rata_semester, rata_rata_ipk);
let b0 =  hitung_b0(data_ipk, rata_rata_semester, rata_rata_ipk);

function prediksi(b0, b1, semester_baru) {
    let pred = b0 + (b1 * semester_baru);

    return pred
}

let coba = prediksi(b0, b1, 9);

console.log(coba);
