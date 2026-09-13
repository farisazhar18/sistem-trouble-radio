async function exportFromSheet() {
  const url =
    "https://script.google.com/macros/s/AKfycbx-w1vxlrpCGv0OZu6S5wHWaOpALrJaw7eXmkDBuTJ89JosUfbJWTm3Jm8LYR7t4qzCPA/exec";
  const response = await fetch(url);
  const data = await response.json(); // data = array 2D

  // Header resmi
  const fixedHeaders = [
    "Lokasi",
    "DAOP",
    "UPT",
    "No Seri Lokomotif",
    "Dipo Induk",
    "Tipe Radio",
    "Tanggal Gangguan",
    "Gangguan",
    "Penyebab",
    "Tindak Lanjut",
    "Kriteria",
    "Keterangan",
    "Status",
  ];

  let cleanedData = [];

  // cek apakah baris pertama = header
  const firstRow = data[0].map((v) => String(v).toLowerCase());
  if (
    firstRow.includes("lokasi") &&
    firstRow.includes("daop") &&
    firstRow.includes("status")
  ) {
    // ✅ sudah ada header → langsung pakai
    cleanedData = data;
  } else {
    // ❌ header kosong → tambahin header fixed
    cleanedData = [fixedHeaders, ...data];
  }

  // Normalisasi Status + Format tanggal
  cleanedData = cleanedData.map((row, idx) => {
    if (idx === 0) return row; // header biarin
    const newRow = [...row];

    // Format tanggal (kolom ke-7 → index 6)
    if (newRow[6]) {
      const date = new Date(newRow[6]);
      if (!isNaN(date)) {
        const d = String(date.getDate()).padStart(2, "0");
        const m = String(date.getMonth() + 1).padStart(2, "0");
        const y = date.getFullYear();
        newRow[6] = `${d}/${m}/${y}`;
      }
    }

    // Status
    newRow[12] = row[12] === "Done" ? "Done" : "On Progress";
    return newRow;
  });

  // Buat workbook
  const ws = XLSX.utils.aoa_to_sheet(cleanedData);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "Temuan dan Gangguan");

  // Auto column width
  const cols = fixedHeaders.map((h) => ({ wch: String(h).length + 5 }));
  ws["!cols"] = cols;

  // Nama file otomatis dengan tanggal hari ini
  const today = new Date();
  const d = String(today.getDate()).padStart(2, "0");
  const m = String(today.getMonth() + 1).padStart(2, "0");
  const y = today.getFullYear();
  const fileName = `Tabel_Gangguan.xlsx`;

  XLSX.writeFile(wb, fileName);
}
