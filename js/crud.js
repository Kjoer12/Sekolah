// Fungsi CRUD untuk data siswa
const siswaCRUD = {
    getAll: function() {
        return JSON.parse(localStorage.getItem('siswaData')) || [];
    },
    
    getById: function(id) {
        const siswa = this.getAll();
        return siswa.find(s => s.id == id);
    },
    
    create: function(data) {
        const siswa = this.getAll();
        // Generate ID baru
        const newId = siswa.length > 0 ? Math.max(...siswa.map(s => s.id)) + 1 : 1;
        data.id = newId;
        
        siswa.push(data);
        localStorage.setItem('siswaData', JSON.stringify(siswa));
        
        // Tambahkan notifikasi
        addNotification('Data Siswa', `Data siswa ${data.nama} telah ditambahkan`, 'fa-user-plus');
        
        return newId;
    },
    
    update: function(id, data) {
        const siswa = this.getAll();
        const index = siswa.findIndex(s => s.id == id);
        
        if (index !== -1) {
            // Simpan ID yang ada
            data.id = siswa[index].id;
            siswa[index] = data;
            localStorage.setItem('siswaData', JSON.stringify(siswa));
            
            // Tambahkan notifikasi
            addNotification('Data Siswa', `Data siswa ${data.nama} telah diperbarui`, 'fa-user-edit');
            
            return true;
        }
        return false;
    },
    
    delete: function(id) {
        const siswa = this.getAll();
        const index = siswa.findIndex(s => s.id == id);
        
        if (index !== -1) {
            const nama = siswa[index].nama;
            siswa.splice(index, 1);
            localStorage.setItem('siswaData', JSON.stringify(siswa));
            
            // Tambahkan notifikasi
            addNotification('Data Siswa', `Data siswa ${nama} telah dihapus`, 'fa-user-minus');
            
            return true;
        }
        return false;
    }
};

// Fungsi CRUD untuk data guru
const guruCRUD = {
    getAll: function() {
        return JSON.parse(localStorage.getItem('guruData')) || [];
    },
    
    getById: function(id) {
        const guru = this.getAll();
        return guru.find(g => g.id == id);
    },
    
    create: function(data) {
        const guru = this.getAll();
        const newId = guru.length > 0 ? Math.max(...guru.map(g => g.id)) + 1 : 1;
        data.id = newId;
        
        guru.push(data);
        localStorage.setItem('guruData', JSON.stringify(guru));
        
        addNotification('Data Guru', `Data guru ${data.nama} telah ditambahkan`, 'fa-chalkboard-teacher');
        
        return newId;
    },
    
    update: function(id, data) {
        const guru = this.getAll();
        const index = guru.findIndex(g => g.id == id);
        
        if (index !== -1) {
            data.id = guru[index].id;
            guru[index] = data;
            localStorage.setItem('guruData', JSON.stringify(guru));
            
            addNotification('Data Guru', `Data guru ${data.nama} telah diperbarui`, 'fa-user-edit');
            
            return true;
        }
        return false;
    },
    
    delete: function(id) {
        const guru = this.getAll();
        const index = guru.findIndex(g => g.id == id);
        
        if (index !== -1) {
            const nama = guru[index].nama;
            guru.splice(index, 1);
            localStorage.setItem('guruData', JSON.stringify(guru));
            
            addNotification('Data Guru', `Data guru ${nama} telah dihapus`, 'fa-user-minus');
            
            return true;
        }
        return false;
    }
};

// Fungsi CRUD untuk data mata pelajaran
const mapelCRUD = {
    getAll: function() {
        return JSON.parse(localStorage.getItem('mapelData')) || [];
    },
    
    getById: function(id) {
        const mapel = this.getAll();
        return mapel.find(m => m.id == id);
    },
    
    create: function(data) {
        const mapel = this.getAll();
        const newId = mapel.length > 0 ? Math.max(...mapel.map(m => m.id)) + 1 : 1;
        data.id = newId;
        
        mapel.push(data);
        localStorage.setItem('mapelData', JSON.stringify(mapel));
        
        addNotification('Mata Pelajaran', `Mata pelajaran ${data.nama} telah ditambahkan`, 'fa-book');
        
        return newId;
    },
    
    update: function(id, data) {
        const mapel = this.getAll();
        const index = mapel.findIndex(m => m.id == id);
        
        if (index !== -1) {
            data.id = mapel[index].id;
            mapel[index] = data;
            localStorage.setItem('mapelData', JSON.stringify(mapel));
            
            addNotification('Mata Pelajaran', `Mata pelajaran ${data.nama} telah diperbarui`, 'fa-edit');
            
            return true;
        }
        return false;
    },
    
    delete: function(id) {
        const mapel = this.getAll();
        const index = mapel.findIndex(m => m.id == id);
        
        if (index !== -1) {
            const nama = mapel[index].nama;
            mapel.splice(index, 1);
            localStorage.setItem('mapelData', JSON.stringify(mapel));
            
            addNotification('Mata Pelajaran', `Mata pelajaran ${nama} telah dihapus`, 'fa-trash');
            
            return true;
        }
        return false;
    }
};

// Fungsi CRUD untuk data pengumuman
const pengumumanCRUD = {
    getAll: function() {
        return JSON.parse(localStorage.getItem('pengumumanData')) || [];
    },
    
    getById: function(id) {
        const pengumuman = this.getAll();
        return pengumuman.find(p => p.id == id);
    },
    
    create: function(data) {
        const pengumuman = this.getAll();
        const newId = pengumuman.length > 0 ? Math.max(...pengumuman.map(p => p.id)) + 1 : 1;
        data.id = newId;
        
        // Tambahkan tanggal saat ini jika tidak ada
        if (!data.tanggal) {
            data.tanggal = new Date().toISOString().split('T')[0];
        }
        
        // Tambahkan penulis jika tidak ada
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if (!data.penulis && currentUser) {
            data.penulis = currentUser.name;
        }
        
        pengumuman.unshift(data); // Tambahkan di awal array
        localStorage.setItem('pengumumanData', JSON.stringify(pengumuman));
        
        addNotification('Pengumuman', `Pengumuman "${data.judul}" telah ditambahkan`, 'fa-bullhorn');
        
        return newId;
    },
    
    update: function(id, data) {
        const pengumuman = this.getAll();
        const index = pengumuman.findIndex(p => p.id == id);
        
        if (index !== -1) {
            data.id = pengumuman[index].id;
            pengumuman[index] = data;
            localStorage.setItem('pengumumanData', JSON.stringify(pengumuman));
            
            addNotification('Pengumuman', `Pengumuman "${data.judul}" telah diperbarui`, 'fa-edit');
            
            return true;
        }
        return false;
    },
    
    delete: function(id) {
        const pengumuman = this.getAll();
        const index = pengumuman.findIndex(p => p.id == id);
        
        if (index !== -1) {
            const judul = pengumuman[index].judul;
            pengumuman.splice(index, 1);
            localStorage.setItem('pengumumanData', JSON.stringify(pengumuman));
            
            addNotification('Pengumuman', `Pengumuman "${judul}" telah dihapus`, 'fa-trash');
            
            return true;
        }
        return false;
    }
};

// Fungsi CRUD untuk data soal
const soalCRUD = {
    getAll: function() {
        return JSON.parse(localStorage.getItem('soalData')) || [];
    },
    
    getById: function(id) {
        const soal = this.getAll();
        return soal.find(s => s.id == id);
    },
    
    create: function(data) {
        const soal = this.getAll();
        const newId = soal.length > 0 ? Math.max(...soal.map(s => s.id)) + 1 : 1;
        data.id = newId;
        
        soal.push(data);
        localStorage.setItem('soalData', JSON.stringify(soal));
        
        addNotification('Bank Soal', `Soal baru telah ditambahkan`, 'fa-question-circle');
        
        return newId;
    },
    
    update: function(id, data) {
        const soal = this.getAll();
        const index = soal.findIndex(s => s.id == id);
        
        if (index !== -1) {
            data.id = soal[index].id;
            soal[index] = data;
            localStorage.setItem('soalData', JSON.stringify(soal));
            
            addNotification('Bank Soal', `Soal telah diperbarui`, 'fa-edit');
            
            return true;
        }
        return false;
    },
    
    delete: function(id) {
        const soal = this.getAll();
        const index = soal.findIndex(s => s.id == id);
        
        if (index !== -1) {
            soal.splice(index, 1);
            localStorage.setItem('soalData', JSON.stringify(soal));
            
            addNotification('Bank Soal', `Soal telah dihapus`, 'fa-trash');
            
            return true;
        }
        return false;
    }
};

// Fungsi CRUD untuk data absensi
const absensiCRUD = {
    getAll: function() {
        return JSON.parse(localStorage.getItem('absensiData')) || [];
    },
    
    getByDate: function(date) {
        const absensi = this.getAll();
        return absensi.filter(a => a.tanggal === date);
    },
    
    getBySiswa: function(nis) {
        const absensi = this.getAll();
        return absensi.filter(a => a.nis === nis);
    },
    
    create: function(data) {
        const absensi = this.getAll();
        const newId = absensi.length > 0 ? Math.max(...absensi.map(a => a.id)) + 1 : 1;
        data.id = newId;
        
        absensi.push(data);
        localStorage.setItem('absensiData', JSON.stringify(absensi));
        
        addNotification('Absensi', `Absensi ${data.nama} telah direkam`, 'fa-clipboard-check');
        
        return newId;
    },
    
    update: function(id, data) {
        const absensi = this.getAll();
        const index = absensi.findIndex(a => a.id == id);
        
        if (index !== -1) {
            data.id = absensi[index].id;
            absensi[index] = data;
            localStorage.setItem('absensiData', JSON.stringify(absensi));
            
            addNotification('Absensi', `Absensi ${data.nama} telah diperbarui`, 'fa-edit');
            
            return true;
        }
        return false;
    },
    
    delete: function(id) {
        const absensi = this.getAll();
        const index = absensi.findIndex(a => a.id == id);
        
        if (index !== -1) {
            const nama = absensi[index].nama;
            absensi.splice(index, 1);
            localStorage.setItem('absensiData', JSON.stringify(absensi));
            
            addNotification('Absensi', `Absensi ${nama} telah dihapus`, 'fa-trash');
            
            return true;
        }
        return false;
    },
    
    // Fungsi untuk mencatat absensi massal
    recordBulk: function(dataArray) {
        const absensi = this.getAll();
        const startId = absensi.length > 0 ? Math.max(...absensi.map(a => a.id)) + 1 : 1;
        
        dataArray.forEach((data, index) => {
            data.id = startId + index;
            absensi.push(data);
        });
        
        localStorage.setItem('absensiData', JSON.stringify(absensi));
        
        addNotification('Absensi', `Absensi ${dataArray.length} siswa telah direkam`, 'fa-clipboard-list');
        
        return dataArray.length;
    }
};

// Fungsi CRUD untuk data kelas
const kelasCRUD = {
    getAll: function() {
        return JSON.parse(localStorage.getItem('kelasData')) || [];
    },
    
    getById: function(id) {
        const kelas = this.getAll();
        return kelas.find(k => k.id == id);
    },
    
    create: function(data) {
        const kelas = this.getAll();
        const newId = kelas.length > 0 ? Math.max(...kelas.map(k => k.id)) + 1 : 1;
        data.id = newId;
        
        kelas.push(data);
        localStorage.setItem('kelasData', JSON.stringify(kelas));
        
        addNotification('Kelas', `Kelas ${data.nama} telah ditambahkan`, 'fa-chalkboard');
        
        return newId;
    },
    
    update: function(id, data) {
        const kelas = this.getAll();
        const index = kelas.findIndex(k => k.id == id);
        
        if (index !== -1) {
            data.id = kelas[index].id;
            kelas[index] = data;
            localStorage.setItem('kelasData', JSON.stringify(kelas));
            
            addNotification('Kelas', `Kelas ${data.nama} telah diperbarui`, 'fa-edit');
            
            return true;
        }
        return false;
    },
    
    delete: function(id) {
        const kelas = this.getAll();
        const index = kelas.findIndex(k => k.id == id);
        
        if (index !== -1) {
            const nama = kelas[index].nama;
            kelas.splice(index, 1);
            localStorage.setItem('kelasData', JSON.stringify(kelas));
            
            addNotification('Kelas', `Kelas ${nama} telah dihapus`, 'fa-trash');
            
            return true;
        }
        return false;
    }
};

// Ekspor fungsi CRUD
window.siswaCRUD = siswaCRUD;
window.guruCRUD = guruCRUD;
window.mapelCRUD = mapelCRUD;
window.pengumumanCRUD = pengumumanCRUD;
window.soalCRUD = soalCRUD;
window.absensiCRUD = absensiCRUD;
window.kelasCRUD = kelasCRUD;