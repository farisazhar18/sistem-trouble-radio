const scriptURL = "https://script.google.com/macros/s/AKfycbx-w1vxlrpCGv0OZu6S5wHWaOpALrJaw7eXmkDBuTJ89JosUfbJWTm3Jm8LYR7t4qzCPA/exec";

const tableBody = document.querySelector("#troubleTable tbody");

// ------------------- LOAD TABLE -------------------
function loadTable() {
  if (!tableBody) return;

  fetch(scriptURL)
    .then(res => res.json())
    .then(rows => {
      tableBody.innerHTML = "";

      rows.forEach((row, index) => {
        const tr = document.createElement("tr");

        row.forEach((cell, colIndex) => {
          if (colIndex === 12) return; // skip status asli
          const td = document.createElement("td");

          if (colIndex === 6 && cell) { // tanggal
            const date = new Date(cell);
            td.textContent = `${String(date.getDate()).padStart(2,"0")}/${String(date.getMonth()+1).padStart(2,"0")}/${date.getFullYear()}`;
          } else td.textContent = cell;

          tr.appendChild(td);
        });

        // Kolom aksi
        const actionTd = document.createElement("td");
        actionTd.classList.add("actions");

        // Dropdown Status
        const select = document.createElement("select");
        select.classList.add("status-select");
        ["On Progress","Done"].forEach(status => {
          const option = document.createElement("option");
          option.value = status;
          option.textContent = status;
          if (row[12] === status) option.selected = true;
          select.appendChild(option);
        });
        select.classList.add(row[12]==="Done"?"done":"on-progress");
        select.addEventListener("change", () => updateStatus(index+2, select.value));
        actionTd.appendChild(select);

        // Tombol Hapus
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Hapus";
        deleteBtn.classList.add("btn", "delete");
        deleteBtn.addEventListener("click", () => deleteRow(index+2));
        actionTd.appendChild(deleteBtn);

        // Tombol Edit
        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.classList.add("btn", "edit");
        editBtn.addEventListener("click", () => startEditRow(tr, row, index+2));
        actionTd.appendChild(editBtn);

        tr.appendChild(actionTd);
        tableBody.appendChild(tr);
      });
    })
    .catch(err => console.error("Gagal load data:", err));
}

// ------------------- UPDATE STATUS -------------------
function updateStatus(row, status){
  const formData = new FormData();
  formData.append("action","updateStatus");
  formData.append("row",row);
  formData.append("status",status);

  fetch(scriptURL,{method:"POST",body:formData})
    .then(res=>res.json())
    .then(data=>{
      if(data.result==="success") loadTable();
    })
    .catch(err=>console.error(err));
}

// ------------------- DELETE ROW -------------------
function deleteRow(row){
  const formData = new FormData();
  formData.append("action","delete");
  formData.append("row",row);

  fetch(scriptURL,{method:"POST",body:formData})
    .then(res=>res.json())
    .then(data=>{
      if(data.result==="success") loadTable();
    })
    .catch(err=>console.error(err));
}

// ------------------- EDIT ROW -------------------
function startEditRow(tr,row,sheetRow){
  const tds = tr.querySelectorAll("td");
  tds.forEach((td,i)=>{
    if(i===tds.length-1) return;
    const input = document.createElement("input");
    if(i===6){ // tanggal
      const parts = td.textContent.split("/");
      input.type="date";
      input.value=`${parts[2]}-${parts[1]}-${parts[0]}`;
    } else input.type="text", input.value=td.textContent;
    td.textContent="";
    td.appendChild(input);
  });

  const actionTd = tds[tds.length-1];
  actionTd.innerHTML="";
  const saveBtn = document.createElement("button");
  saveBtn.textContent="Simpan";
  saveBtn.classList.add("btn", "primary");
  saveBtn.addEventListener("click",()=>{
    const newData = Array.from(tr.querySelectorAll("td")).slice(0,-1).map((td,i)=>{
      const input = td.querySelector("input");
      if(!input) return td.textContent;
      if(i===6){
        const date=new Date(input.value);
        return `${String(date.getDate()).padStart(2,"0")}/${String(date.getMonth()+1).padStart(2,"0")}/${date.getFullYear()}`;
      } else return input.value;
    });

    updateRow(sheetRow,newData);
  });

  actionTd.appendChild(saveBtn);
}

// ------------------- UPDATE ROW -------------------
function updateRow(row,rowData){
  const formData = new FormData();
  formData.append("action","updateRow");
  formData.append("row",row);

  const fields=["lokasi","daop","upt","noSeri","dipoInduk","tipeRadio","tanggalGangguan","gangguan","penyebab","tindakLanjut","kriteria","keterangan"];
  fields.forEach((f,i)=>formData.append(f,rowData[i]));

  fetch(scriptURL,{method:"POST",body:formData})
    .then(res=>res.json())
    .then(data=>{
      if(data.result==="success") loadTable();
    })
    .catch(err=>console.error(err));
}

// ------------------- EXPORT EXCEL -------------------
function exportTableToExcel() {
  const table = document.getElementById("troubleTable");
  const tempTable = document.createElement("table"); // tabel sementara

  // Buat header baru
  const thead = document.createElement("thead");
  const headerRow = table.querySelector("thead tr").cloneNode(true);
  thead.appendChild(headerRow);
  tempTable.appendChild(thead);

  // Buat body baru
  const tbody = document.createElement("tbody");
  const rows = table.querySelectorAll("tbody tr");
  
  rows.forEach((tr) => {
    const newTr = document.createElement("tr");
    const cells = tr.querySelectorAll("td");

    cells.forEach((td, i) => {
      const newTd = document.createElement("td");

      // Jika ini kolom Status (dropdown)
      const select = td.querySelector("select");
      if (select) {
        newTd.textContent = select.value;
      } else {
        // Jika ini kolom tanggal (index 6)
        if (i === 6) {
          const parts = td.textContent.split("/");
          if (parts.length === 3) {
            // Tetap tampil dd/mm/yyyy
            newTd.textContent = `${parts[0]}/${parts[1]}/${parts[2]}`;
          } else {
            newTd.textContent = td.textContent;
          }
        } else {
          newTd.textContent = td.textContent;
        }
      }

      newTr.appendChild(newTd);
    });

    tbody.appendChild(newTr);
  });

}


// ------------------- INIT -------------------
document.addEventListener("DOMContentLoaded", loadTable);
