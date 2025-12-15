// Inisialisasi data pengguna contoh
document.addEventListener('DOMContentLoaded', function() {
    // Cek apakah sudah ada data pengguna
    if (!localStorage.getItem('users')) {
        const users = [
            {
                id: 1,
                username: 'admin',
                password: 'password123',
                name: 'Administrator',
                email: 'admin@sekolahmodern.id',
                role: 'admin',
                avatar: ''
            },
            {
                id: 2,
                username: 'guru',
                password: 'password123',
                name: 'Dr. Rina Wijaya, M.Pd',
                email: 'guru@sekolahmodern.id',
                role: 'guru',
                avatar: ''
            },
            {
                id: 3,
                username: 'siswa',
                password: 'password123',
                name: 'Ahmad Fauzi',
                email: 'siswa@sekolahmodern.id',
                role: 'siswa',
                avatar: ''
            }
        ];
        localStorage.setItem('users', JSON.stringify(users));
    }
    
    // Inisialisasi form login
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
});

// Fungsi untuk menangani login
function handleLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    const notification = document.getElementById('loginNotification');
    
    // Validasi input
    if (!username || !password) {
        showNotification('Username dan password harus diisi', 'error');
        return;
    }
    
    // Cek kredensial
    const users = JSON.parse(localStorage.getItem('users'));
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        // Hapus password sebelum disimpan
        const userToStore = { ...user };
        delete userToStore.password;
        
        // Simpan data pengguna yang sedang login
        localStorage.setItem('currentUser', JSON.stringify(userToStore));
        
        // Jika remember me dicentang, simpan username
        if (rememberMe) {
            localStorage.setItem('rememberedUsername', username);
        } else {
            localStorage.removeItem('rememberedUsername');
        }
        
        // Tampilkan notifikasi sukses
        showNotification('Login berhasil! Mengalihkan...', 'success');
        
        // Redirect ke dashboard setelah 1 detik
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 1000);
    } else {
        showNotification('Username atau password salah', 'error');
    }
}

// Fungsi untuk menampilkan notifikasi
function showNotification(message, type) {
    const notification = document.getElementById('loginNotification');
    const notificationText = document.getElementById('notificationText');
    
    if (notification && notificationText) {
        notificationText.textContent = message;
        notification.style.display = 'block';
        notification.style.backgroundColor = type === 'success' ? '#27ae60' : '#e74c3c';
        
        // Sembunyikan notifikasi setelah 3 detik
        setTimeout(() => {
            notification.style.display = 'none';
        }, 3000);
    }
}

// Fungsi untuk mengisi username jika diingat
function fillRememberedUsername() {
    const rememberedUsername = localStorage.getItem('rememberedUsername');
    const usernameInput = document.getElementById('username');
    
    if (rememberedUsername && usernameInput) {
        usernameInput.value = rememberedUsername;
        document.getElementById('rememberMe').checked = true;
    }
}

// Panggil fungsi ini saat halaman login dimuat
if (window.location.pathname.includes('index.html') || 
    window.location.pathname === '/' || 
    window.location.pathname.endsWith('/')) {
    document.addEventListener('DOMContentLoaded', fillRememberedUsername);
}