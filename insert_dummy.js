const scriptURL = "https://script.google.com/macros/s/AKfycbx-w1vxlrpCGv0OZu6S5wHWaOpALrJaw7eXmkDBuTJ89JosUfbJWTm3Jm8LYR7t4qzCPA/exec";

const dummyData = [
  { lokasi: "Stasiun Bandung", daop: "2 BD", upt: "Sintelis", noSeri: "CC2061355", dipoInduk: "BD", tipeRadio: "Motorola GM338", tanggalGangguan: "2023-10-01", gangguan: "Mati Total", penyebab: "Power Supply Rusak", tindakLanjut: "Ganti Power Supply", kriteria: "power", keterangan: "Selesai ditangani" },
  { lokasi: "Stasiun Jakarta Kota", daop: "1 JAK", upt: "Sintelis", noSeri: "CC2017711", dipoInduk: "JNG", tipeRadio: "Kenwood NX-700", tanggalGangguan: "2023-10-05", gangguan: "Suara Putus-putus", penyebab: "Konektor Antena Longgar", tindakLanjut: "Kencangkan Konektor", kriteria: "konektor", keterangan: "Perlu pengecekan berkala" },
  { lokasi: "Stasiun Semarang Tawang", daop: "4 SM", upt: "Sintelis", noSeri: "CC2039501", dipoInduk: "SMC", tipeRadio: "Motorola GM338", tanggalGangguan: "2023-10-10", gangguan: "Tidak Bisa Transmit", penyebab: "Hank / Software Error", tindakLanjut: "Reset Radio", kriteria: "hank", keterangan: "" },
  { lokasi: "Stasiun Surabaya Gubeng", daop: "8 SGU", upt: "Sintelis", noSeri: "CC2061312", dipoInduk: "SDT", tipeRadio: "Kenwood NX-700", tanggalGangguan: "2023-10-15", gangguan: "Layar Blank", penyebab: "Kabel Console Terlepas", tindakLanjut: "Pasang Kembali Kabel", kriteria: "console", keterangan: "" },
  { lokasi: "Stasiun Yogyakarta", daop: "6 YK", upt: "Sintelis", noSeri: "CC2018320", dipoInduk: "YK", tipeRadio: "Motorola GM338", tanggalGangguan: "2023-10-20", gangguan: "Tombol PTT Rusak", penyebab: "Pemakaian Wajar", tindakLanjut: "Ganti Handset", kriteria: "handset", keterangan: "Menunggu part" }
];

async function insertDummy() {
  for (const data of dummyData) {
    const formData = new FormData();
    formData.append("action", "add");
    for (const key in data) {
      formData.append(key, data[key]);
    }

    console.log(`Mengirim data untuk ${data.lokasi}...`);
    try {
      const response = await fetch(scriptURL, {
        method: "POST",
        body: formData,
      });
      const result = await response.json();
      console.log(`Hasil: ${JSON.stringify(result)}`);
    } catch (e) {
      console.error(e);
    }
  }
}

insertDummy();
