/* ============================
   LOGIN SYSTEM
============================ */
function login(e) {
    e.preventDefault();
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if(user === "" || pass === ""){
        alert("Isi semua data!");
        return false;
    }

    // Default akun demo
    if(user === "admin" && pass === "123"){
        localStorage.setItem("loggedUser", user);
        window.location = "dashboard.html";
        return;
    }

    alert("Username atau password salah!");
}

/* ============================
   PROTECTION
============================ */
if (window.location.pathname.includes("dashboard") ||
    window.location.pathname.includes("/pages/")) {

    if(!localStorage.getItem("loggedUser")){
        window.location = "../index.html";
    }
}

/* ============================
   DISPLAY USER
============================ */
if(document.getElementById("userName")){
    document.getElementById("userName").innerText = localStorage.getItem("loggedUser");
}

/* ============================
   LOGOUT
============================ */
function logout(){
    localStorage.removeItem("loggedUser");
    window.location = "../index.html";
}

/* ============================
   SIDEBAR COLLAPSE
============================ */
function toggleSidebar(){
    document.getElementById("sidebar").classList.toggle("collapsed");
}

/* ============================
   DARK MODE
============================ */
function toggleDark(){
    document.body.classList.toggle("dark");
}

/* ============================
   NOTIFICATION POPUP
============================ */
function showNotif(){
    alert("Notifikasi fitur demo!");
}