// Bank soal. key: pg = indeks pilihan (0=A); pgk = daftar indeks; bs/mt = true/false per pernyataan
const BACAAN = {
 "voucher_belanja": {
  "id": "voucher_belanja",
  "title": "Voucher Belanja",
  "content": "Dina berbelanja melalui aplikasi. Cashback adalah pengembalian sebagian uang belanja yang dihitung berdasarkan persentase dari total belanja, dengan batas maksimal tertentu.",
  "table": {
   "columns": [
    "Voucher",
    "Penawaran cashback"
   ],
   "rows": [
    [
     "A",
     "20% maksimal Rp30.000"
    ],
    [
     "B",
     "10% maksimal Rp20.000"
    ],
    [
     "C",
     "15% maksimal Rp50.000"
    ],
    [
     "D",
     "5% maksimal Rp10.000"
    ]
   ]
  },
  "note": "Contoh: belanja Rp200.000 dengan voucher A menghasilkan perhitungan 20% × Rp200.000 = Rp40.000. Karena batas maksimal Rp30.000, cashback yang diterima adalah Rp30.000."
 },
 "tangki_minyak": {
  "id": "tangki_minyak",
  "title": "Tangki Minyak",
  "content": "Pak Arman memiliki dua tangki penyimpanan minyak berbentuk balok. Minyak dalam kedua tangki akan dikemas ke dalam botol dan jeriken sesuai kebutuhan pelanggan.",
  "table": {
   "columns": [
    "Tangki",
    "Panjang",
    "Lebar",
    "Tinggi"
   ],
   "rows": [
    [
     "Jenis A",
     "6 dm",
     "2 m",
     "0,8 m"
    ],
    [
     "Jenis B",
     "8 dm",
     "2,2 m",
     "1 m"
    ]
   ]
  }
 }
};
const SOAL = [
 {
  "id": 1,
  "cat": "Bilangan",
  "topic": "Operasi bilangan berpangkat",
  "text": "Hasil dari operasi bilangan berpangkat (2⁵ × 2⁻³) ÷ 2⁴ adalah ....",
  "type": "pg",
  "options": [
   "2⁻⁴",
   "2⁻²",
   "2²",
   "2⁴"
  ],
  "key": 1,
  "explain": "<br>Sifat: aᵐ × aⁿ = aᵐ⁺ⁿ dan aᵐ ÷ aⁿ = aᵐ⁻ⁿ.<br>2⁵ × 2⁻³ = 2⁵⁺⁽⁻³⁾ = 2².<br>2² ÷ 2⁴ = 2²⁻⁴ = 2⁻² (sama dengan 1/4)."
 },
 {
  "id": 2,
  "cat": "Bilangan",
  "topic": "Operasi bilangan dan persentase",
  "text": "Dina melakukan dua transaksi terpisah, masing-masing senilai Rp100.000. Setiap voucher hanya dapat digunakan satu kali. Voucher mana yang memberikan cashback lebih dari Rp12.000 pada transaksi Rp100.000?",
  "passage": "voucher_belanja",
  "type": "pgk",
  "options": [
   "Voucher A",
   "Voucher B",
   "Voucher C",
   "Voucher D"
  ],
  "key": [
   0,
   2
  ],
  "explain": "<br>Cashback = persen × Rp100.000, lalu dibandingkan dengan batas maksimal.<br>A: 20% = Rp20.000 (di bawah batas Rp30.000), lebih dari Rp12.000.<br>B: 10% = Rp10.000, tidak lebih dari Rp12.000.<br>C: 15% = Rp15.000 (di bawah batas Rp50.000), lebih dari Rp12.000.<br>D: 5% = Rp5.000, tidak lebih dari Rp12.000.<br>Jadi jawabannya A dan C."
 },
 {
  "id": 3,
  "cat": "Bilangan",
  "topic": "Analisis persentase",
  "text": "Tentukan benar atau salah pada setiap pernyataan berikut.",
  "passage": "voucher_belanja",
  "type": "bs",
  "statements": [
   "Belanja Rp80.000 dengan voucher A menghasilkan cashback Rp16.000.",
   "Belanja Rp200.000 dengan voucher B menghasilkan cashback Rp20.000.",
   "Belanja Rp300.000 dengan voucher D menghasilkan cashback Rp15.000."
  ],
  "key": [
   true,
   true,
   false
  ],
  "explain": "<br>1) Voucher A: 20% × Rp80.000 = Rp16.000, belum melewati batas Rp30.000. Benar.<br>2) Voucher B: 10% × Rp200.000 = Rp20.000, tepat di batas maksimal. Benar.<br>3) Voucher D: 5% × Rp300.000 = Rp15.000, melewati batas Rp10.000, jadi yang diterima Rp10.000. Salah."
 },
 {
  "id": 4,
  "cat": "Bilangan",
  "topic": "Membandingkan bilangan desimal",
  "text": "Empat buah ditimbang dan diukur kandungan airnya. Buah yang memiliki berat terbesar sekaligus kandungan air terbanyak adalah ....",
  "table": {
   "columns": [
    "Buah",
    "Berat (gram)",
    "Kandungan air (mL)"
   ],
   "rows": [
    [
     "A",
     "118,45",
     "125,5"
    ],
    [
     "B",
     "130,75",
     "145,8"
    ],
    [
     "C",
     "130,57",
     "140,9"
    ],
    [
     "D",
     "125,80",
     "143,2"
    ]
   ]
  },
  "type": "pg",
  "options": [
   "Buah A",
   "Buah B",
   "Buah C",
   "Buah D"
  ],
  "key": 1,
  "explain": "<br>Bandingkan bagian bulat dulu, lalu angka di belakang koma.<br>Berat: 130,75 > 130,57 > 125,80 > 118,45, terberat adalah B.<br>Air: 145,8 > 143,2 > 140,9 > 125,5, terbanyak adalah B.<br>Buah B memenuhi kedua syarat."
 },
 {
  "id": 5,
  "cat": "Bilangan",
  "topic": "Diskon dan kerugian",
  "text": "Sebuah toko membeli sepasang sepatu dengan harga modal Rp250.000. Harga labelnya Rp300.000. Saat promosi, toko memberikan diskon 20% dari harga label. Sepatu terjual dengan harga setelah diskon. Berapa besar kerugian toko?",
  "type": "pg",
  "options": [
   "Rp5.000",
   "Rp10.000",
   "Rp15.000",
   "Rp20.000"
  ],
  "key": 1,
  "explain": "<br>Diskon = 20% × Rp300.000 = Rp60.000.<br>Harga jual = Rp300.000 − Rp60.000 = Rp240.000.<br>Harga jual lebih kecil dari modal, berarti rugi.<br>Rugi = Rp250.000 − Rp240.000 = Rp10.000. Diskon dihitung dari harga label, bukan dari modal."
 },
 {
  "id": 6,
  "cat": "Aljabar",
  "topic": "Unsur-unsur bentuk aljabar",
  "text": "Diketahui bentuk aljabar 3x² − 2xy + 4y² + 5x − 7. Tentukan benar atau salah pada setiap pernyataan.",
  "type": "bs",
  "statements": [
   "Terdapat dua variabel, yaitu x dan y.",
   "Konstanta pada bentuk aljabar tersebut adalah −7.",
   "Bilangan 3, −2, dan 4 merupakan koefisien suku-suku yang memuat variabel."
  ],
  "key": [
   true,
   true,
   true
  ],
  "explain": "<br>Suku-sukunya: 3x², −2xy, 4y², 5x, dan −7.<br>1) Huruf yang mewakili nilai adalah x dan y. Benar.<br>2) Suku tanpa variabel adalah −7, tandanya ikut ditulis. Benar.<br>3) Koefisien adalah angka di depan variabel: 3 pada x², −2 pada xy, 4 pada y² (dan 5 pada x). Jadi 3, −2, dan 4 memang koefisien. Benar."
 },
 {
  "id": 7,
  "cat": "Aljabar",
  "topic": "Relasi dan fungsi",
  "text": "Perhatikan tiga diagram panah berikut dari himpunan A ke himpunan B. Tentukan apakah setiap diagram merupakan fungsi.",
  "type": "bs",
  "statements": [
   "Diagram 1 merupakan fungsi.",
   "Diagram 2 merupakan fungsi.",
   "Diagram 3 merupakan fungsi."
  ],
  "key": [
   true,
   false,
   false
  ],
  "explain": "<br>Syarat fungsi: setiap anggota A punya tepat satu pasangan di B.<br>1) 1, 2, dan 3 masing-masing punya satu pasangan. Fungsi.<br>2) Angka 1 punya dua pasangan (a dan b). Bukan fungsi.<br>3) Angka 3 tidak punya pasangan. Bukan fungsi.<br>Anggota B boleh tidak terpakai atau dipakai lebih dari sekali.",
  "diagram": true
 },
 {
  "id": 8,
  "cat": "Aljabar",
  "topic": "Model fungsi linear",
  "text": "Biaya pemasangan awal layanan air bersih adalah Rp600.000. Biaya pemakaian air Rp2.000 per meter kubik. Hubungan biaya total dinyatakan y = 600.000 + 2.000x, dengan x pemakaian air (m³) dan y biaya total (rupiah). Seorang pelanggan membayar Rp740.000. Tentukan benar atau salah.",
  "type": "bs",
  "statements": [
   "Pemakaian air pelanggan tersebut mencapai 70 m³.",
   "Jika biaya pemasangan tidak dihitung, biaya pemakaian air adalah Rp140.000.",
   "Biaya total mencapai Rp800.000 jika pemakaian air 100 m³."
  ],
  "key": [
   true,
   true,
   true
  ],
  "explain": "<br>Model: y = 600.000 + 2.000x.<br>1) 740.000 = 600.000 + 2.000x, maka 2.000x = 140.000 dan x = 70 m³. Benar.<br>2) Biaya tanpa pemasangan = 740.000 − 600.000 = Rp140.000. Benar.<br>3) Untuk x = 100: y = 600.000 + 200.000 = Rp800.000. Benar."
 },
 {
  "id": 9,
  "cat": "Aljabar",
  "topic": "Sistem koordinat Kartesius",
  "text": "Sebuah taman sekolah hanya mengizinkan pembangunan gazebo di kuadran I, III, dan IV. Tentukan apakah titik berikut berada di wilayah yang diizinkan.",
  "type": "bs",
  "statements": [
   "Titik (9, −2) bisa digunakan.",
   "Titik (−2, 9) bisa digunakan.",
   "Titik (−9, −9) bisa digunakan."
  ],
  "key": [
   true,
   false,
   true
  ],
  "explain": "<br>Kuadran I (+, +), II (−, +), III (−, −), IV (+, −). Yang diizinkan I, III, dan IV.<br>1) (9, −2) di kuadran IV, diizinkan. Pernyataan benar.<br>2) (−2, 9) di kuadran II, tidak diizinkan. Pernyataan \"bisa digunakan\" salah.<br>3) (−9, −9) di kuadran III, diizinkan. Pernyataan benar."
 },
 {
  "id": 10,
  "cat": "Aljabar",
  "topic": "Pertidaksamaan linear satu variabel",
  "text": "Himpunan penyelesaian dari 4x + 12 ≤ 2x + 6 adalah ....",
  "type": "pg",
  "options": [
   "x ≤ −3",
   "x ≥ −3",
   "x ≤ 3",
   "x ≥ 3"
  ],
  "key": 0,
  "explain": "<br>4x + 12 ≤ 2x + 6<br>Kurangi kedua ruas dengan 2x: 2x + 12 ≤ 6.<br>Kurangi kedua ruas dengan 12: 2x ≤ −6.<br>Bagi dengan 2 (positif, tanda tetap): x ≤ −3."
 },
 {
  "id": 11,
  "cat": "Aljabar",
  "topic": "Sistem persamaan linear dua variabel",
  "text": "Di bazar sekolah, 2 kotak kue putu dan 3 kotak kue pancong berharga Rp31.000. Sementara itu, 3 kotak kue putu dan 2 kotak kue pancong berharga Rp29.000. Harga 3 kotak kue putu dan 1 kotak kue pancong adalah ....",
  "type": "pg",
  "options": [
   "Rp17.000",
   "Rp19.000",
   "Rp22.000",
   "Rp25.000"
  ],
  "key": 2,
  "explain": "<br>Misalkan p = harga sekotak kue putu dan c = harga sekotak kue pancong.<br>(1) 2p + 3c = 31.000<br>(2) 3p + 2c = 29.000<br>Jumlahkan: 5p + 5c = 60.000, maka p + c = 12.000.<br>Kurangkan (2) − (1): p − c = −2.000.<br>Diperoleh 2p = 10.000, p = 5.000 dan c = 7.000.<br>3p + c = 15.000 + 7.000 = Rp22.000."
 },
 {
  "id": 12,
  "cat": "Aljabar",
  "topic": "Model matematika bentuk aljabar",
  "text": "Rani membeli 3 buku tulis dan 2 pulpen. Tono membeli dua kali jumlah barang yang dibeli Rani, sedangkan Bima membeli tiga kali jumlah barang yang dibeli Rani. Jika harga satu buku tulis x rupiah dan satu pulpen y rupiah, total harga pembelian ketiga siswa adalah ....",
  "type": "pg",
  "options": [
   "6x + 4y",
   "12x + 8y",
   "18x + 12y",
   "24x + 16y"
  ],
  "key": 2,
  "explain": "<br>Belanja Rani = 3x + 2y.<br>Belanja Tono = 2 × (3x + 2y) = 6x + 4y.<br>Belanja Bima = 3 × (3x + 2y) = 9x + 6y.<br>Total = (3 + 6 + 9)x + (2 + 4 + 6)y = 18x + 12y."
 },
 {
  "id": 13,
  "cat": "Aljabar",
  "topic": "Rumus fungsi linear",
  "text": "Diketahui pasangan berurutan {(2, 9.000), (5, 15.000), (8, 21.000)}. Angka pertama menyatakan kuota internet (GB) dan angka kedua harga (rupiah). Rumus fungsi harga f(x) adalah ....",
  "type": "pg",
  "options": [
   "f(x) = 2.000x + 5.000",
   "f(x) = 3.000x + 2.000",
   "f(x) = 2.000x + 3.000",
   "f(x) = 1.000x + 8.000"
  ],
  "key": 0,
  "explain": "<br>Bentuk fungsi linear: f(x) = ax + b.<br>a = (15.000 − 9.000) ÷ (5 − 2) = 2.000.<br>Masukkan (2, 9.000): 9.000 = 2.000 × 2 + b, maka b = 5.000.<br>Jadi f(x) = 2.000x + 5.000.<br>Cek (8, 21.000): 16.000 + 5.000 = 21.000, cocok."
 },
 {
  "id": 14,
  "cat": "Aljabar",
  "topic": "Pola bilangan",
  "text": "Pada hiasan dinding, tingkat ke-1 terdiri atas 1 kepingan segitiga dan 2 kepingan persegi panjang. Setiap tingkat berikutnya memiliki satu kepingan segitiga dan satu kepingan persegi panjang lebih banyak daripada tingkat sebelumnya. Berapa jumlah seluruh kepingan pada tingkat ke-12?",
  "type": "pg",
  "options": [
   "12 kepingan",
   "13 kepingan",
   "24 kepingan",
   "25 kepingan"
  ],
  "key": 3,
  "explain": "<br>Tingkat 1: 1 segitiga dan 2 persegi panjang.<br>Tiap tingkat naik, masing-masing bertambah 1.<br>Tingkat n: n segitiga dan (n + 1) persegi panjang.<br>Tingkat 12: 12 + 13 = 25 kepingan. Yang ditanya isi tingkat ke-12 saja, bukan jumlah semua tingkat."
 },
 {
  "id": 15,
  "cat": "Aljabar",
  "topic": "Pola bilangan dan konfigurasi objek",
  "text": "Sekolah membuat dua hiasan dinding yang sama. Setiap hiasan memiliki 8 tingkat. Pada tingkat ke-n terdapat n kepingan segitiga dan n+1 kepingan persegi panjang. Persediaan sekolah adalah 70 kepingan segitiga dan 90 kepingan persegi panjang. Tentukan benar atau salah.",
  "type": "bs",
  "statements": [
   "Sekolah memerlukan tambahan 2 kepingan segitiga.",
   "Persediaan kepingan persegi panjang masih tersisa 2 buah.",
   "Sekolah memerlukan tambahan total 4 kepingan."
  ],
  "key": [
   true,
   true,
   false
  ],
  "explain": "<br>Segitiga satu hiasan: 1 + 2 + ... + 8 = 36, dua hiasan = 72.<br>Persegi panjang satu hiasan: 2 + 3 + ... + 9 = 44, dua hiasan = 88.<br>1) Persediaan 70, kurang 72 − 70 = 2. Benar.<br>2) Persediaan 90, sisa 90 − 88 = 2. Benar.<br>3) Tambahan hanya 2 segitiga. Sisa persegi panjang tidak bisa menggantikan segitiga, dan total tambahan bukan 4. Salah."
 },
 {
  "id": 16,
  "cat": "Geometri dan Pengukuran",
  "topic": "Hubungan antar-sudut",
  "text": "Dua garis lurus AB dan CD berpotongan di titik O. Dua sudut yang bersebelahan besarnya (3x + 15)° dan 105°. Nilai x adalah ....",
  "type": "pg",
  "options": [
   "15",
   "20",
   "25",
   "30"
  ],
  "key": 1,
  "explain": "<br>Dua sudut bersebelahan pada garis lurus saling berpelurus (jumlahnya 180°).<br>(3x + 15) + 105 = 180<br>3x + 120 = 180<br>3x = 60, maka x = 20."
 },
 {
  "id": 17,
  "cat": "Data dan Himpunan",
  "topic": "Himpunan kegemaran siswa",
  "text": "Di kelas VIII terdapat 32 siswa. Sebanyak 18 siswa menyukai sepak bola, 15 siswa menyukai bulu tangkis, dan 7 siswa menyukai keduanya. Anggap siswa yang tidak menyukai kedua olahraga tersebut tidak termasuk anggota gabungan kedua himpunan. Tentukan benar atau salah pada setiap pernyataan.",
  "type": "bs",
  "statements": [
   "Banyak siswa yang menyukai sepak bola atau bulu tangkis adalah 26 siswa.",
   "Banyak siswa yang hanya menyukai sepak bola adalah 11 siswa.",
   "Banyak siswa yang tidak menyukai kedua olahraga tersebut adalah 6 siswa.",
   "Banyak siswa yang hanya menyukai bulu tangkis adalah 8 siswa."
  ],
  "key": [
   true,
   true,
   true,
   true
  ],
  "explain": "<br>S = sepak bola = 18, B = bulu tangkis = 15, keduanya = 7.<br>1) S atau B = 18 + 15 − 7 = 26. Dikurangi 7 agar tidak terhitung dua kali. Benar.<br>2) Hanya S = 18 − 7 = 11. Benar.<br>3) Tidak keduanya = 32 − 26 = 6. Benar.<br>4) Hanya B = 15 − 7 = 8. Benar."
 },
 {
  "id": 18,
  "cat": "Geometri dan Pengukuran",
  "topic": "Bola melambung dan deret geometri tak hingga",
  "text": "Sebuah bola dijatuhkan dari ketinggian 10 meter. Setiap kali menyentuh lantai, bola memantul hingga mencapai 3/5 dari ketinggian pantulan sebelumnya. Jika bola terus memantul, berapakah jumlah seluruh jarak yang ditempuh bola sampai pantulannya berlangsung terus-menerus?",
  "type": "pg",
  "options": [
   "25 meter",
   "30 meter",
   "35 meter",
   "40 meter"
  ],
  "key": 3,
  "explain": "<br>Jatuh pertama: 10 m.<br>Pantulan pertama: 3/5 × 10 = 6 m, berikutnya 3,6 m, dan seterusnya.<br>Jumlah tinggi pantulan: a ÷ (1 − r) = 6 ÷ (1 − 0,6) = 15 m.<br>Setiap pantulan ditempuh naik dan turun: 2 × 15 = 30 m.<br>Total = 10 + 30 = 40 m."
 },
 {
  "id": 19,
  "cat": "Geometri dan Pengukuran",
  "topic": "Teorema Pythagoras",
  "text": "Jarak mendatar antara bagian bawah dan atas sebuah tangga adalah 240 cm. Tinggi tangga dari lantai adalah 180 cm. Pegangan dipasang mengikuti sisi miring tangga. Pilihan bahan yang cukup dan memiliki sisa paling sedikit adalah ....",
  "type": "pg",
  "options": [
   "Kayu jati 3,2 meter",
   "Kayu meranti 2,8 meter",
   "Besi 3,5 meter",
   "Aluminium 4 meter"
  ],
  "key": 0,
  "explain": "<br>Pegangan adalah sisi miring segitiga siku-siku.<br>c² = 240² + 180² = 57.600 + 32.400 = 90.000.<br>c = 300 cm = 3 m.<br>2,8 m tidak cukup. Sisa 3,2 m = 0,2 m, sisa 3,5 m = 0,5 m, sisa 4 m = 1 m.<br>Sisa paling sedikit: kayu jati 3,2 m."
 },
 {
  "id": 20,
  "cat": "Geometri dan Pengukuran",
  "topic": "Translasi",
  "text": "Segitiga PQR memiliki titik P(1,1), Q(4,1), dan R(2,4). Segitiga KLM memiliki titik K(−3,−1), L(0,−1), dan M(−2,2). Segitiga PQR ditranslasikan dengan T = (−4,−2). Posisi hasil translasi terhadap segitiga KLM adalah ....",
  "type": "pg",
  "options": [
   "Tegak lurus",
   "Berpotongan",
   "Sejajar",
   "Berhimpit"
  ],
  "key": 3,
  "explain": "<br>Translasi (−4, −2): x dikurangi 4 dan y dikurangi 2.<br>P(1,1) menjadi (−3,−1) = K.<br>Q(4,1) menjadi (0,−1) = L.<br>R(2,4) menjadi (−2,2) = M.<br>Ketiga titik tepat sama, jadi kedua segitiga berhimpit."
 },
 {
  "id": 21,
  "cat": "Geometri dan Pengukuran",
  "topic": "Luas bangun datar gabungan",
  "text": "Sebuah taman berbentuk gabungan persegi panjang dan segitiga. Persegi panjang memiliki panjang 12 m dan lebar 8 m. Segitiga menempel pada salah satu sisi lebar persegi panjang, dengan alas 8 m dan tinggi 5 m. Kedua bangun tidak bertumpuk. Berapa luas seluruh taman?",
  "type": "pg",
  "options": [
   "96 m²",
   "108 m²",
   "116 m²",
   "136 m²"
  ],
  "key": 2,
  "explain": "<br>Luas persegi panjang = 12 × 8 = 96 m².<br>Luas segitiga = 1/2 × 8 × 5 = 20 m².<br>Karena tidak bertumpuk, luas dijumlahkan: 96 + 20 = 116 m²."
 },
 {
  "id": 22,
  "cat": "Geometri dan Pengukuran",
  "topic": "Kesebangunan bangun datar",
  "text": "Persegi panjang besar memiliki panjang 16 cm dan lebar 10 cm. Persegi panjang kecil sebangun dengan persegi panjang besar. Perbandingan ukuran panjang persegi panjang kecil terhadap besar adalah 1:2. Keliling persegi panjang kecil adalah ....",
  "type": "pg",
  "options": [
   "13 cm",
   "20 cm",
   "26 cm",
   "52 cm"
  ],
  "key": 2,
  "explain": "<br>Perbandingan sisi yang bersesuaian 1 : 2.<br>Panjang kecil = 16 ÷ 2 = 8 cm, lebar kecil = 10 ÷ 2 = 5 cm.<br>Keliling = 2 × (8 + 5) = 26 cm."
 },
 {
  "id": 23,
  "cat": "Geometri dan Pengukuran",
  "topic": "Volume bangun ruang",
  "text": "Tangki jenis B terisi penuh dan seluruh minyak akan dikemas. Sebanyak 300 botol berukuran 2 liter telah diisi. Sisa minyak dimasukkan ke jeriken berukuran 5 liter. Pilih semua pernyataan yang benar.",
  "passage": "tangki_minyak",
  "type": "pgk",
  "options": [
   "Jumlah botol yang digunakan lebih banyak daripada jeriken.",
   "Total botol dan jeriken yang terisi adalah 532 kemasan.",
   "Sisa minyak setelah pengisian 300 botol adalah 1.160 liter.",
   "Banyak jeriken yang terisi adalah 230 buah."
  ],
  "key": [
   0,
   1,
   2
  ],
  "explain": "<br>Ubah ke desimeter: 8 dm × 22 dm × 10 dm = 1.760 dm³ = 1.760 liter.<br>Isi 300 botol = 300 × 2 = 600 liter.<br>Sisa = 1.760 − 600 = 1.160 liter.<br>Jeriken = 1.160 ÷ 5 = 232 buah.<br>A: 300 botol lebih banyak dari 232 jeriken. Benar.<br>B: 300 + 232 = 532 kemasan. Benar.<br>C: sisa 1.160 liter. Benar.<br>D: jeriken 232, bukan 230. Salah."
 },
 {
  "id": 24,
  "cat": "Geometri dan Pengukuran",
  "topic": "Analisis volume dan kapasitas",
  "text": "Volume tangki A adalah 960 liter dan volume tangki B adalah 1.760 liter. Bu Susi menggunakan jeriken 30 liter dan Pak Angga menggunakan jeriken 25 liter. Tentukan apakah setiap rencana pembagian berikut mungkin atau tidak mungkin jika seluruh minyak harus habis tanpa sisa.",
  "passage": "tangki_minyak",
  "type": "mt",
  "statements": [
   "Tangki A: Bu Susi membawa 22 jeriken dan Pak Angga membawa 12 jeriken.",
   "Tangki B: Bu Susi membawa 2 jeriken dan Pak Angga membawa 68 jeriken.",
   "Tangki A: Bu Susi membawa 20 jeriken dan Pak Angga membawa 15 jeriken."
  ],
  "key": [
   true,
   true,
   false
  ],
  "explain": "<br>Mungkin jika total isi jeriken tepat sama dengan volume tangki.<br>Bu Susi 30 liter, Pak Angga 25 liter.<br>1) Tangki A: 22 × 30 + 12 × 25 = 660 + 300 = 960 liter. Mungkin.<br>2) Tangki B: 2 × 30 + 68 × 25 = 60 + 1.700 = 1.760 liter. Mungkin.<br>3) Tangki A: 20 × 30 + 15 × 25 = 600 + 375 = 975 liter, melebihi 960 liter. Tidak mungkin."
 },
 {
  "id": 25,
  "cat": "Data dan Peluang",
  "topic": "Penyajian data dalam diagram garis",
  "text": "Penjualan buku tulis selama Januari–Juli berturut-turut adalah 120, 140, 130, 160, 150, 180, dan 170 buku. Deskripsi diagram garis yang tepat adalah ....",
  "table": {
   "columns": [
    "Bulan",
    "Jumlah penjualan"
   ],
   "rows": [
    [
     "Januari",
     "120"
    ],
    [
     "Februari",
     "140"
    ],
    [
     "Maret",
     "130"
    ],
    [
     "April",
     "160"
    ],
    [
     "Mei",
     "150"
    ],
    [
     "Juni",
     "180"
    ],
    [
     "Juli",
     "170"
    ]
   ]
  },
  "type": "pg",
  "options": [
   "Penjualan selalu meningkat setiap bulan.",
   "Penjualan naik, turun, naik, turun, naik, lalu turun.",
   "Penjualan selalu menurun setiap bulan.",
   "Penjualan tetap sama setiap bulan."
  ],
  "key": 1,
  "explain": "<br>Data: 120, 140, 130, 160, 150, 180, 170.<br>Jan ke Feb naik, Feb ke Mar turun, Mar ke Apr naik, Apr ke Mei turun, Mei ke Jun naik, Jun ke Jul turun.<br>Polanya naik dan turun bergantian."
 },
 {
  "id": 26,
  "cat": "Data dan Peluang",
  "topic": "Modus",
  "text": "Durasi bermain game seorang siswa selama 12 minggu adalah 10, 14, 18, 14, 20, 16, 14, 12, 10, 14, 18, dan 12 jam. Durasi yang paling sering muncul adalah ....",
  "type": "pg",
  "options": [
   "10 jam",
   "12 jam",
   "14 jam",
   "18 jam"
  ],
  "key": 2,
  "explain": "<br>Hitung kemunculan: 10 jam (2 kali), 12 jam (2), 14 jam (4), 16 jam (1), 18 jam (2), 20 jam (1).<br>Total 12 data, cocok.<br>Modus = 14 jam."
 },
 {
  "id": 27,
  "cat": "Data dan Peluang",
  "topic": "Rata-rata (mean)",
  "text": "Waktu belajar mandiri selama 12 minggu (jam) adalah 12, 10, 14, 12, 10, 8, 12, 10, 8, 6, 8, dan 6. Fase pertama adalah minggu 1–4, fase kedua minggu 5–8, dan fase akhir minggu 9–12. Pilih semua pernyataan yang benar.",
  "type": "pgk",
  "options": [
   "Rata-rata fase pertama adalah 12 jam.",
   "Rata-rata fase kedua adalah 10 jam.",
   "Rata-rata fase akhir adalah 7 jam.",
   "Rata-rata berkurang 5 jam dari fase pertama ke fase akhir."
  ],
  "key": [
   0,
   1,
   2,
   3
  ],
  "explain": "<br>Fase 1: (12 + 10 + 14 + 12) ÷ 4 = 48 ÷ 4 = 12 jam. A benar.<br>Fase 2: (10 + 8 + 12 + 10) ÷ 4 = 40 ÷ 4 = 10 jam. B benar.<br>Fase akhir: (8 + 6 + 8 + 6) ÷ 4 = 28 ÷ 4 = 7 jam. C benar.<br>Penurunan = 12 − 7 = 5 jam. D benar."
 },
 {
  "id": 28,
  "cat": "Data dan Peluang",
  "topic": "Peluang kejadian tunggal",
  "text": "Dalam kotak terdapat 8 figur Saka dan 12 figur Kirana. Riana mengambil 3 figur secara acak dan mendapatkan 1 Saka serta 2 Kirana. Setelah itu Santi mengambil satu figur dari sisa kotak. Peluang Santi mendapatkan figur Saka adalah ....",
  "type": "pg",
  "options": [
   "7/20",
   "8/20",
   "7/17",
   "8/17"
  ],
  "key": 2,
  "explain": "<br>Awal: 8 Saka + 12 Kirana = 20 figur.<br>Riana mengambil 1 Saka dan 2 Kirana.<br>Sisa: 7 Saka dan 10 Kirana = 17 figur.<br>Peluang Santi mendapat Saka = 7/17."
 },
 {
  "id": 29,
  "cat": "Data dan Peluang",
  "topic": "Peluang berdasarkan informasi",
  "text": "Mesin penetas membutuhkan waktu 18 hari untuk menetaskan telur. Terdapat 100 telur: 20 berusia 2 hari, 35 berusia 4 hari, 30 berusia 6 hari, dan 15 berusia 8 hari. Jika satu telur dipilih secara acak, peluang telur tersebut menetas dalam waktu paling lama 10 hari ke depan adalah ....",
  "type": "pg",
  "options": [
   "3/20",
   "1/15",
   "1/10",
   "1/8"
  ],
  "key": 0,
  "explain": "<br>Telur menetas setelah 18 hari, sisa waktu = 18 − usia.<br>Usia 2 hari: 16 hari lagi. Usia 4: 14 hari. Usia 6: 12 hari. Usia 8: 10 hari.<br>Hanya usia 8 hari (15 telur) yang menetas paling lama 10 hari lagi.<br>Peluang = 15/100 = 3/20."
 },
 {
  "id": 30,
  "cat": "Data dan Peluang",
  "topic": "Peluang dan pengambilan tanpa pengembalian",
  "text": "Dalam sebuah kotak terdapat kartu berkode A, B, dan C. Tiga kartu berkode A diambil sekaligus. Setelah pengambilan, tersisa 28 kartu. Banyak kartu C yang tersisa adalah 8. Banyak kartu B yang tersisa lebih banyak daripada kartu A yang tersisa. Jika jumlah kartu A dan B yang tersisa adalah 20, berapakah kemungkinan jumlah kartu B pada awalnya? Pilih semua jawaban yang benar.",
  "type": "pgk",
  "options": [
   "10 kartu",
   "11 kartu",
   "12 kartu",
   "14 kartu"
  ],
  "key": [
   1,
   2,
   3
  ],
  "explain": "<br>Semua kartu yang diambil berkode A, jadi jumlah B awal = B yang tersisa.<br>Tersisa 28 kartu dengan C = 8, maka A + B = 20.<br>Syarat B lebih banyak dari A: B lebih dari 10.<br>10 kartu: A = 10, sama banyak, tidak memenuhi.<br>11 kartu: A = 9, memenuhi.<br>12 kartu: A = 8, memenuhi.<br>14 kartu: A = 6, memenuhi."
 }
];
