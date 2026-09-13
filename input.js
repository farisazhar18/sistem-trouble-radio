const scriptURL = "https://script.google.com/macros/s/AKfycbx-w1vxlrpCGv0OZu6S5wHWaOpALrJaw7eXmkDBuTJ89JosUfbJWTm3Jm8LYR7t4qzCPA/exec";

const form = document.getElementById("troubleForm");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    formData.append("action", "add"); // supaya Apps Script tahu ini add

    fetch(scriptURL, { method: "POST", body: formData })
      .then(res => res.json())
      .then(data => {
        if (data.result === "success") {
          alert("✅ Data berhasil dikirim!");
          form.reset();
        } else {
          alert("⚠️ Gagal mengirim data!");
        }
      })
      .catch(err => console.error(err));
  });
}
