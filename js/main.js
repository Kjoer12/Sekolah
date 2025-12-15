// Inisialisasi aplikasi
document.addEventListener('DOMContentLoaded', function() {
    // Cek apakah pengguna sudah login
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const isLoginPage = window.location.pathname.includes('index.html') || 
                       window.location.pathname === '/' || 
                       window.location.pathname.endsWith('/');
    
    if (!currentUser && !isLoginPage) {
        // Redirect ke halaman login jika belum login
        window.location.href = 'index.html';
        return;
    }
    
    if (currentUser && !isLoginPage) {
        // Inisialisasi dashboard jika sudah login
        initDashboard();
        initSidebar();
        initTheme();
        initNotifications();
        
        // Update user info di header
        updateUserInfo(currentUser);
    }
    
    // Inisialisasi komponen umum
    initModals();
    initTables();
    initForms();
    
    // Inisialisasi data contoh jika belum ada
    initSampleData();
});

// Fungsi inisialisasi dashboard
function initDashboard() {
    // Update welcome message
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
        const welcomeElement = document.querySelector('.welcome-section h2');
        if (welcomeElement) {
            welcomeElement.innerHTML = `Selamat datang, <span class="user-name-highlight">${currentUser.name}</span>!`;
        }
    }
    
    // Update statistik
    updateDashboardStats();
    
    // Update aktivitas terbaru
    updateRecentActivity();
}

// Fungsi inisialisasi sidebar
function initSidebar() {
    const toggleSidebarBtn = document.querySelector('.toggle-sidebar');
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const sidebar = document.querySelector('.sidebar');
    
    if (toggleSidebarBtn) {
        toggleSidebarBtn.addEventListener('click', function() {
            sidebar.classList.toggle('collapsed');
        });
    }
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            sidebar.classList.toggle('active');
        });
    }
    
    // Set active menu item berdasarkan halaman saat ini
    setActiveMenuItem();
}

// Fungsi untuk menentukan menu aktif
function setActiveMenuItem() {
    const currentPage = window.location.pathname.split('/').pop();
    const menuItems = document.querySelectorAll('.menu-item');
    
    menuItems.forEach(item => {
        item.classList.remove('active');
        const href = item.getAttribute('href');
        
        if (href === currentPage || 
            (currentPage === '' && href === 'dashboard.html') ||
            (currentPage === 'index.html' && href === 'dashboard.html')) {
            item.classList.add('active');
        }
    });
}

// Fungsi inisialisasi tema (dark/light mode)
function initTheme() {
    const themeToggle = document.querySelector('.theme-toggle');
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    // Terapkan tema yang disimpan
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        if (themeToggle) {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
    }
    
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-mode');
            
            if (document.body.classList.contains('dark-mode')) {
                localStorage.setItem('theme', 'dark');
                this.innerHTML = '<i class="fas fa-sun"></i>';
            } else {
                localStorage.setItem('theme', 'light');
                this.innerHTML = '<i class="fas fa-moon"></i>';
            }
        });
    }
}

// Fungsi inisialisasi notifikasi
function initNotifications() {
    const notificationIcon = document.querySelector('.notification-icon');
    const notificationBadge = document.querySelector('.notification-badge');
    
    // Hitung notifikasi yang belum dibaca
    const notifications = JSON.parse(localStorage.getItem('notifications')) || [];
    const unreadCount = notifications.filter(n => !n.read).length;
    
    if (notificationBadge && unreadCount > 0) {
        notificationBadge.textContent = unreadCount;
        notificationBadge.style.display = 'flex';
    } else if (notificationBadge) {
        notificationBadge.style.display = 'none';
    }
    
    // Tampilkan notifikasi saat ikon diklik
    if (notificationIcon) {
        notificationIcon.addEventListener('click', function() {
            showNotificationsModal();
        });
    }
}

// Fungsi untuk menampilkan modal notifikasi
function showNotificationsModal() {
    const notifications = JSON.parse(localStorage.getItem('notifications')) || [];
    
    let notificationHTML = '';
    
    if (notifications.length === 0) {
        notificationHTML = '<p class="no-notifications">Tidak ada notifikasi.</p>';
    } else {
        notifications.forEach((notification, index) => {
            notificationHTML += `
                <div class="notification-item ${notification.read ? 'read' : 'unread'}">
                    <div class="notification-icon">
                        <i class="fas ${notification.icon || 'fa-bell'}"></i>
                    </div>
                    <div class="notification-content">
                        <h4>${notification.title}</h4>
                        <p>${notification.message}</p>
                        <span class="notification-time">${notification.time}</span>
                    </div>
                    ${!notification.read ? 
                        `<button class="mark-read-btn" data-index="${index}">
                            <i class="fas fa-check"></i>
                        </button>` : ''
                    }
                </div>
            `;
        });
    }
    
    // Buat modal notifikasi
    const modalHTML = `
        <div class="modal-overlay active" id="notificationsModal">
            <div class="modal">
                <div class="modal-header">
                    <h3>Notifikasi</h3>
                    <button class="modal-close"><i class="fas fa-times"></i></button>
                </div>
                <div class="modal-body">
                    <div class="notifications-list">
                        ${notificationHTML}
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-secondary" id="markAllRead">Tandai Semua Dibaca</button>
                    <button class="btn btn-danger" id="clearNotifications">Hapus Semua</button>
                </div>
            </div>
        </div>
    `;
    
    // Tambahkan modal ke body
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    // Tambahkan event listeners
    document.querySelector('#notificationsModal .modal-close').addEventListener('click', function() {
        document.getElementById('notificationsModal').remove();
    });
    
    document.getElementById('markAllRead').addEventListener('click', function() {
        markAllNotificationsAsRead();
        document.getElementById('notificationsModal').remove();
        initNotifications(); // Refresh notifikasi
    });
    
    document.getElementById('clearNotifications').addEventListener('click', function() {
        if (confirm('Apakah Anda yakin ingin menghapus semua notifikasi?')) {
            localStorage.removeItem('notifications');
            document.getElementById('notificationsModal').remove();
            initNotifications(); // Refresh notifikasi
        }
    });
    
    // Tandai notifikasi sebagai dibaca
    document.querySelectorAll('.mark-read-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const index = this.getAttribute('data-index');
            markNotificationAsRead(index);
            this.parentElement.classList.remove('unread');
            this.parentElement.classList.add('read');
            this.remove();
            initNotifications(); // Refresh notifikasi
        });
    });
}

// Fungsi untuk menandai notifikasi sebagai dibaca
function markNotificationAsRead(index) {
    const notifications = JSON.parse(localStorage.getItem('notifications')) || [];
    if (notifications[index]) {
        notifications[index].read = true;
        localStorage.setItem('notifications', JSON.stringify(notifications));
    }
}

// Fungsi untuk menandai semua notifikasi sebagai dibaca
function markAllNotificationsAsRead() {
    const notifications = JSON.parse(localStorage.getItem('notifications')) || [];
    notifications.forEach(notification => {
        notification.read = true;
    });
    localStorage.setItem('notifications', JSON.stringify(notifications));
}

// Fungsi untuk menambahkan notifikasi baru
function addNotification(title, message, icon = 'fa-bell') {
    const notifications = JSON.parse(localStorage.getItem('notifications')) || [];
    
    notifications.unshift({
        title,
        message,
        icon,
        time: new Date().toLocaleTimeString('id-ID', { 
            hour: '2-digit', 
            minute: '2-digit' 
        }),
        read: false
    });
    
    // Simpan maksimal 50 notifikasi
    if (notifications.length > 50) {
        notifications.pop();
    }
    
    localStorage.setItem('notifications', JSON.stringify(notifications));
    initNotifications(); // Refresh notifikasi
}

// Fungsi untuk mengupdate informasi pengguna
function updateUserInfo(user) {
    const userAvatar = document.querySelector('.user-avatar');
    const userName = document.querySelector('.user-name');
    const userRole = document.querySelector('.user-role');
    
    if (userAvatar && user.name) {
        // Ambil inisial untuk avatar
        const initials = user.name.split(' ').map(n => n[0]).join('').toUpperCase();
        userAvatar.textContent = initials.substring(0, 2);
    }
    
    if (userName) {
        userName.textContent = user.name;
    }
    
    if (userRole) {
        userRole.textContent = user.role === 'admin' ? 'Administrator' : 
                               user.role === 'guru' ? 'Guru' : 'Siswa';
    }
}

// Fungsi untuk mengupdate statistik dashboard
function updateDashboardStats() {
    const siswaData = JSON.parse(localStorage.getItem('siswaData')) || [];
    const guruData = JSON.parse(localStorage.getItem('guruData')) || [];
    const kelasData = JSON.parse(localStorage.getItem('kelasData')) || [];
    const mapelData = JSON.parse(localStorage.getItem('mapelData')) || [];
    
    // Update statistik
    const statValues = {
        siswa: siswaData.length,
        guru: guruData.length,
        kelas: kelasData.length,
        mapel: mapelData.length
    };
    
    // Update elemen statistik jika ada
    Object.keys(statValues).forEach(key => {
        const element = document.querySelector(`.stat-${key} h3`);
        if (element) {
            element.textContent = statValues[key];
        }
    });
}

// Fungsi untuk mengupdate aktivitas terbaru
function updateRecentActivity() {
    const activities = JSON.parse(localStorage.getItem('activities')) || [];
    
    // Jika tidak ada aktivitas, buat contoh
    if (activities.length === 0) {
        const sampleActivities = [
            {
                type: 'attendance',
                title: 'Absensi harian',
                description: 'Absensi siswa kelas X IPA 1 telah diinput',
                time: '10:30'
            },
            {
                type: 'assignment',
                title: 'Tugas baru',
                description: 'Tugas Matematika telah diberikan',
                time: '09:15'
            },
            {
                type: 'announcement',
                title: 'Pengumuman',
                description: 'Pengumuman ujian tengah semester',
                time: '08:00'
            },
            {
                type: 'exam',
                title: 'Ujian',
                description: 'Ujian Bahasa Indonesia telah selesai',
                time: 'Kemarin'
            }
        ];
        
        localStorage.setItem('activities', JSON.stringify(sampleActivities));
    }
}

// Fungsi inisialisasi modal
function initModals() {
    // Tutup modal saat klik di luar
    document.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal-overlay')) {
            event.target.remove();
        }
    });
    
    // Tutup modal dengan tombol escape
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            const modal = document.querySelector('.modal-overlay.active');
            if (modal) {
                modal.remove();
            }
        }
    });
}

// Fungsi inisialisasi tabel
function initTables() {
    // Implementasi sorting untuk tabel
    document.querySelectorAll('th[data-sortable]').forEach(th => {
        th.addEventListener('click', function() {
            const table = this.closest('table');
            const columnIndex = Array.from(this.parentElement.children).indexOf(this);
            const isAscending = this.classList.contains('asc');
            
            // Reset semua header
            table.querySelectorAll('th').forEach(h => {
                h.classList.remove('asc', 'desc');
            });
            
            // Toggle sort order
            this.classList.toggle('asc', !isAscending);
            this.classList.toggle('desc', isAscending);
            
            // Sort table
            sortTable(table, columnIndex, isAscending);
        });
    });
    
    // Implementasi pencarian untuk tabel
    document.querySelectorAll('.search-box input').forEach(input => {
        input.addEventListener('input', function() {
            const tableId = this.closest('.table-container').querySelector('table').id;
            const searchTerm = this.value.toLowerCase();
            
            if (tableId) {
                filterTable(tableId, searchTerm);
            }
        });
    });
}

// Fungsi untuk mengurutkan tabel
function sortTable(table, column, isAscending) {
    const tbody = table.querySelector('tbody');
    const rows = Array.from(tbody.querySelectorAll('tr'));
    
    rows.sort((a, b) => {
        const aValue = a.children[column].textContent.trim();
        const bValue = b.children[column].textContent.trim();
        
        // Coba parsing sebagai angka
        const aNum = parseFloat(aValue.replace(/[^\d.-]/g, ''));
        const bNum = parseFloat(bValue.replace(/[^\d.-]/g, ''));
        
        if (!isNaN(aNum) && !isNaN(bNum)) {
            return isAscending ? aNum - bNum : bNum - aNum;
        } else {
            // Bandingkan sebagai string
            return isAscending ? 
                aValue.localeCompare(bValue) : 
                bValue.localeCompare(aValue);
        }
    });
    
    // Hapus baris yang ada
    rows.forEach(row => tbody.removeChild(row));
    
    // Tambahkan baris yang sudah diurutkan
    rows.forEach(row => tbody.appendChild(row));
}

// Fungsi untuk memfilter tabel
function filterTable(tableId, searchTerm) {
    const table = document.getElementById(tableId);
    if (!table) return;
    
    const rows = table.querySelectorAll('tbody tr');
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm) ? '' : 'none';
    });
}

// Fungsi inisialisasi form
function initForms() {
    // Validasi form
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function(event) {
            if (!validateForm(this)) {
                event.preventDefault();
                return false;
            }
            return true;
        });
    });
}

// Fungsi validasi form
function validateForm(form) {
    let isValid = true;
    const inputs = form.querySelectorAll('input[required], select[required], textarea[required]');
    
    inputs.forEach(input => {
        const errorElement = input.nextElementSibling?.classList.contains('error-message') ? 
                            input.nextElementSibling : 
                            input.parentElement.querySelector('.error-message');
        
        if (!input.value.trim()) {
            if (errorElement) {
                errorElement.textContent = 'Field ini wajib diisi';
                errorElement.style.display = 'block';
            }
            input.style.borderColor = 'var(--danger-color)';
            isValid = false;
        } else {
            if (errorElement) {
                errorElement.textContent = '';
                errorElement.style.display = 'none';
            }
            input.style.borderColor = '';
            
            // Validasi khusus untuk email
            if (input.type === 'email' && !isValidEmail(input.value)) {
                if (errorElement) {
                    errorElement.textContent = 'Format email tidak valid';
                    errorElement.style.display = 'block';
                }
                input.style.borderColor = 'var(--danger-color)';
                isValid = false;
            }
            
            // Validasi panjang password
            if (input.type === 'password' && input.value.length < 6) {
                if (errorElement) {
                    errorElement.textContent = 'Password minimal 6 karakter';
                    errorElement.style.display = 'block';
                }
                input.style.borderColor = 'var(--danger-color)';
                isValid = false;
            }
        }
    });
    
    return isValid;
}

// Fungsi untuk memvalidasi email
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Fungsi untuk inisialisasi data contoh
function initSampleData() {
    // Data siswa contoh
    if (!localStorage.getItem('siswaData')) {
        const sampleSiswa = [
            {
                id: 1,
                nis: '2024001',
                nama: 'Ahmad Fauzi',
                kelas: 'X IPA 1',
                jurusan: 'IPA',
                alamat: 'Jl. Merdeka No. 10',
                telp: '081234567890',
                email: 'ahmad@example.com',
                tanggal_lahir: '2008-05-15'
            },
            {
                id: 2,
                nis: '2024002',
                nama: 'Siti Rahma',
                kelas: 'X IPA 1',
                jurusan: 'IPA',
                alamat: 'Jl. Sudirman No. 25',
                telp: '081298765432',
                email: 'siti@example.com',
                tanggal_lahir: '2008-08-22'
            },
            {
                id: 3,
                nis: '2024003',
                nama: 'Budi Santoso',
                kelas: 'X IPS 1',
                jurusan: 'IPS',
                alamat: 'Jl. Gatot Subroto No. 5',
                telp: '081312345678',
                email: 'budi@example.com',
                tanggal_lahir: '2008-03-10'
            }
        ];
        localStorage.setItem('siswaData', JSON.stringify(sampleSiswa));
    }
    
    // Data guru contoh
    if (!localStorage.getItem('guruData')) {
        const sampleGuru = [
            {
                id: 1,
                nip: '198001011',
                nama: 'Dr. Rina Wijaya, M.Pd',
                mata_pelajaran: 'Matematika',
                kelas: 'X IPA 1, X IPA 2',
                telp: '08111222333',
                email: 'rina@example.com',
                alamat: 'Jl. Pendidikan No. 1'
            },
            {
                id: 2,
                nip: '198002022',
                nama: 'Drs. Agus Setiawan',
                mata_pelajaran: 'Fisika',
                kelas: 'X IPA 1, XI IPA 1',
                telp: '08122333444',
                email: 'agus@example.com',
                alamat: 'Jl. Ilmu Pengetahuan No. 5'
            }
        ];
        localStorage.setItem('guruData', JSON.stringify(sampleGuru));
    }
    
    // Data mata pelajaran contoh
    if (!localStorage.getItem('mapelData')) {
        const sampleMapel = [
            { id: 1, kode: 'MAT', nama: 'Matematika', kelas: 'X, XI, XII', guru: 'Dr. Rina Wijaya, M.Pd' },
            { id: 2, kode: 'FIS', nama: 'Fisika', kelas: 'X, XI, XII', guru: 'Drs. Agus Setiawan' },
            { id: 3, kode: 'KIM', nama: 'Kimia', kelas: 'X, XI, XII', guru: 'Dra. Sri Mulyani' },
            { id: 4, kode: 'BIO', nama: 'Biologi', kelas: 'X, XI, XII', guru: 'Siti Aminah, M.Si' },
            { id: 5, kode: 'BIN', nama: 'Bahasa Indonesia', kelas: 'X, XI, XII', guru: 'Drs. Budi Santoso' }
        ];
        localStorage.setItem('mapelData', JSON.stringify(sampleMapel));
    }
    
    // Data kelas contoh
    if (!localStorage.getItem('kelasData')) {
        const sampleKelas = [
            { id: 1, nama: 'X IPA 1', wali_kelas: 'Dr. Rina Wijaya, M.Pd', jumlah_siswa: 32 },
            { id: 2, nama: 'X IPA 2', wali_kelas: 'Drs. Agus Setiawan', jumlah_siswa: 30 },
            { id: 3, nama: 'X IPS 1', wali_kelas: 'Dra. Sri Mulyani', jumlah_siswa: 28 },
            { id: 4, nama: 'XI IPA 1', wali_kelas: 'Siti Aminah, M.Si', jumlah_siswa: 35 },
            { id: 5, nama: 'XI IPS 1', wali_kelas: 'Drs. Budi Santoso', jumlah_siswa: 29 }
        ];
        localStorage.setItem('kelasData', JSON.stringify(sampleKelas));
    }
    
    // Data pengumuman contoh
    if (!localStorage.getItem('pengumumanData')) {
        const samplePengumuman = [
            {
                id: 1,
                judul: 'Ujian Tengah Semester',
                isi: 'Ujian Tengah Semester akan dilaksanakan pada tanggal 15-20 Oktober 2024. Seluruh siswa diharapkan mempersiapkan diri dengan baik.',
                tanggal: '2024-10-01',
                penulis: 'Dr. Rina Wijaya, M.Pd',
                penting: true
            },
            {
                id: 2,
                judul: 'Libur Hari Guru',
                isi: 'Dalam rangka memperingati Hari Guru Nasional, sekolah akan libur pada tanggal 25 November 2024.',
                tanggal: '2024-11-20',
                penulis: 'Kepala Sekolah',
                penting: false
            },
            {
                id: 3,
                judul: 'Ekstrakurikuler Pramuka',
                isi: 'Kegiatan ekstrakurikuler pramuka akan dilaksanakan setiap hari Jumat sore pukul 15.00-17.00 WIB. Pendaftaran dibuka hingga tanggal 10 Oktober 2024.',
                tanggal: '2024-10-05',
                penulis: 'Pembina Pramuka',
                penting: false
            }
        ];
        localStorage.setItem('pengumumanData', JSON.stringify(samplePengumuman));
    }
    
    // Data soal contoh
    if (!localStorage.getItem('soalData')) {
        const sampleSoal = [
            {
                id: 1,
                mapel: 'Matematika',
                jenis: 'pilihan_ganda',
                tingkat_kesulitan: 'sedang',
                pertanyaan: 'Berapakah hasil dari 2x + 3y jika x = 5 dan y = 7?',
                pilihan: ['31', '29', '25', '35'],
                jawaban_benar: 0,
                poin: 10
            },
            {
                id: 2,
                mapel: 'Fisika',
                jenis: 'essay',
                tingkat_kesulitan: 'sulit',
                pertanyaan: 'Jelaskan hukum Newton pertama tentang gerak!',
                jawaban_benar: '',
                poin: 20
            }
        ];
        localStorage.setItem('soalData', JSON.stringify(sampleSoal));
    }
    
    // Data absensi contoh
    if (!localStorage.getItem('absensiData')) {
        const today = new Date().toISOString().split('T')[0];
        const sampleAbsensi = [
            {
                id: 1,
                tanggal: today,
                nis: '2024001',
                nama: 'Ahmad Fauzi',
                kelas: 'X IPA 1',
                status: 'hadir',
                keterangan: ''
            },
            {
                id: 2,
                tanggal: today,
                nis: '2024002',
                nama: 'Siti Rahma',
                kelas: 'X IPA 1',
                status: 'sakit',
                keterangan: 'Demam'
            }
        ];
        localStorage.setItem('absensiData', JSON.stringify(sampleAbsensi));
    }
}

// Fungsi untuk logout
function logout() {
    if (confirm('Apakah Anda yakin ingin keluar?')) {
        localStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    }
}

// Fungsi untuk menampilkan modal konfirmasi
function showConfirmModal(message, callback) {
    const modalHTML = `
        <div class="modal-overlay active">
            <div class="modal">
                <div class="modal-header">
                    <h3>Konfirmasi</h3>
                    <button class="modal-close"><i class="fas fa-times"></i></button>
                </div>
                <div class="modal-body">
                    <p>${message}</p>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-secondary" id="confirmCancel">Batal</button>
                    <button class="btn btn-danger" id="confirmOk">OK</button>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    
    document.getElementById('confirmCancel').addEventListener('click', function() {
        document.querySelector('.modal-overlay.active').remove();
    });
    
    document.getElementById('confirmOk').addEventListener('click', function() {
        document.querySelector('.modal-overlay.active').remove();
        if (callback) callback();
    });
    
    document.querySelector('.modal-overlay.active .modal-close').addEventListener('click', function() {
        document.querySelector('.modal-overlay.active').remove();
    });
}

// Ekspor fungsi yang diperlukan
window.logout = logout;
window.showConfirmModal = showConfirmModal;
window.addNotification = addNotification;