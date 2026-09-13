const scriptURL =
  "https://script.google.com/macros/s/AKfycbx-w1vxlrpCGv0OZu6S5wHWaOpALrJaw7eXmkDBuTJ89JosUfbJWTm3Jm8LYR7t4qzCPA/exec";

let chartTanggal, chartKriteria;

function createCharts(data) {
  const byTanggal = {};
  const byKriteria = {};

  data.forEach((row) => {
    const tanggalRaw = row[6]; // index 6 = tanggalGangguan
    const kriteria = row[10];  // index 10 = kriteria

    // Format tanggal dd/mm/yyyy
    let tanggal = "";
    if (tanggalRaw) {
      const d = new Date(tanggalRaw);
      const day = String(d.getDate()).padStart(2, "0");
      const month = String(d.getMonth() + 1).padStart(2, "0");
      const year = d.getFullYear();
      tanggal = `${day}/${month}/${year}`;
    }

    byTanggal[tanggal] = (byTanggal[tanggal] || 0) + 1;
    byKriteria[kriteria] = (byKriteria[kriteria] || 0) + 1;
  });

  if (chartTanggal) chartTanggal.destroy();
  if (chartKriteria) chartKriteria.destroy();

    // Chart per tanggal (bar)
  chartTanggal = new Chart(document.getElementById("chartTanggal"), {
    type: 'bar', // ubah dari "line" jadi "bar"
    data: {
      labels: Object.keys(byTanggal),
      datasets: [
        {
          label: "Jumlah Gangguan",
          data: Object.values(byTanggal),
          backgroundColor: [
            "#3366cc",
            "#66cccc",
            "#264653",
            "#8ecae6",
            "#023047",
            "#4a90e2",
            "#6ec6ca"
            
          ],
          barThickness: 30,   // atur ketebalan batang
          maxBarThickness: 40 // batas maksimal
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      aspectRatio: 2, // misal lebar 1.5x dari tinggi
      plugins: {
        title: {
          display: true,
          font: { size: 18, weight: "bold" },
        },
        legend: { display: false } // biar ga muncul legend warna
      },
      scales: {
        x: {
          grid: { display: false }, // hapus garis vertikal
        },
        y: {
          beginAtZero: true,
          ticks: { stepSize: 1 },
        },
      },
    },
  });


  // Chart per kriteria (pie)
  chartKriteria = new Chart(document.getElementById("chartKriteria"), {
    type: "pie",
    data: {
      labels: Object.keys(byKriteria),
      datasets: [
        {
          data: Object.values(byKriteria),
          backgroundColor: [
            "#0055a4",
            "#ff6600",
            "#33cc99",
            "#ff3366",
            "#0066ff",
          ],
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      aspectRatio: 2,
      plugins: {
        title: {
          display: true,
          font: { size: 18, weight: "bold" },
        },
      },
    },
  });
}

// Ambil data dari Google Sheets
async function loadCharts() {
  try {
    const response = await fetch(scriptURL);
    const data = await response.json();
    createCharts(data);
  } catch (err) {
    console.error("Gagal memuat data chart:", err);
  }
}

document.addEventListener("DOMContentLoaded", loadCharts);
