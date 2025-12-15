/* ================================
   STORAGE DATABASE
================================ */
if (!localStorage.getItem("db_siswa")) localStorage.setItem("db_siswa", "[]");
if (!localStorage.getItem("db_guru")) localStorage.setItem("db_guru", "[]");
if (!localStorage.getItem("db_pengumuman")) localStorage.setItem("db_pengumuman", "[]");

/* Generic save */
function saveDB(key, data){
    localStorage.setItem(key, JSON.stringify(data));
}

function loadDB(key){
    return JSON.parse(localStorage.getItem(key) || "[]");
}