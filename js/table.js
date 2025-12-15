/* ============================
   TABLE RENDERING
============================ */
function renderSiswa(){
    let db = loadDB("db_siswa");
    let search = document.getElementById("searchSiswa").value.toLowerCase();
    let tbody = document.querySelector("#tableSiswa tbody");

    tbody.innerHTML = "";

    db.filter(x => x.nama.toLowerCase().includes(search))
      .forEach((x,i)=>{
        tbody.innerHTML += `
            <tr>
                <td>${x.nama}</td>
                <td>${x.kelas}</td>
                <td>${x.jurusan}</td>
                <td>
                    <button onclick="editSiswa(${i})">Edit</button>
                    <button onclick="deleteSiswa(${i})">Hapus</button>
                </td>
            </tr>
        `;
    });
}

/* ============================
   CRUD SISWA
============================ */
function saveSiswa(){
    let db = loadDB("db_siswa");

    db.push({
        nama: document.getElementById("inputNama").value,
        kelas: document.getElementById("inputKelas").value,
        jurusan: document.getElementById("inputJurusan").value
    });

    saveDB("db_siswa", db);
    closeModal('modalSiswa');
    renderSiswa();
}

function deleteSiswa(i){
    let db = loadDB("db_siswa");
    db.splice(i,1);
    saveDB("db_siswa", db);
    renderSiswa();
}