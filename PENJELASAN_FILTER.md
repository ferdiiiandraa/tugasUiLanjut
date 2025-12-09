# Penjelasan Fitur Filter Todo App

## 🎯 Apa itu Fitur Filter?

Fitur filter adalah kemampuan untuk menampilkan todo berdasarkan kategori tertentu. Dengan fitur ini, pengguna bisa fokus melihat todo yang **pending** (belum dikerjakan), **completed** (sudah selesai), atau **semua** todo sekaligus.

---

## 📋 Konsep Dasar

### 1. **State (Status)**
State adalah data yang menyimpan informasi. Dalam aplikasi ini, kita menambahkan:
```javascript
filter: 'all'  // Menyimpan filter yang sedang aktif
```

Nilai yang bisa disimpan:
- `'all'` = Tampilkan semua todo
- `'pending'` = Tampilkan hanya todo yang belum selesai
- `'completed'` = Tampilkan hanya todo yang sudah selesai

### 2. **Getter (Pengambil Data)**
Getter adalah fungsi untuk mengambil dan memproses data. Kita membuat getter bernama `filteredTodos`:

```javascript
filteredTodos: (state) => {
  if (state.filter === 'pending') {
    return state.todos.filter(todo => !todo.isCompleted)
  } else if (state.filter === 'completed') {
    return state.todos.filter(todo => todo.isCompleted)
  }
  return state.todos  // Jika 'all', tampilkan semua
}
```

**Cara kerjanya:**
- Jika filter = `'pending'`, tampilkan hanya todo yang `isCompleted` adalah `false`
- Jika filter = `'completed'`, tampilkan hanya todo yang `isCompleted` adalah `true`
- Jika filter = `'all'`, tampilkan semua todo

### 3. **Action (Aksi)**
Action adalah fungsi untuk mengubah state. Kita menambahkan:

```javascript
setFilter(filterType) {
  this.filter = filterType
}
```

Fungsi ini menerima parameter `filterType` dan mengubah nilai `filter` ke nilai yang dikirim.

---

## 🎨 Implementasi di UI (User Interface)

### Tombol Filter
Kami menambahkan 3 tombol di interface:

```html
<button @click="setFilter('all')">Semua ({{ todos.length }})</button>
<button @click="setFilter('pending')">Pending ({{ pendingTodos.length }})</button>
<button @click="setFilter('completed')">Selesai ({{ completedTodos.length }})</button>
```

**Penjelasan:**
- `@click="setFilter('all')"` = Saat tombol diklik, jalankan action `setFilter` dengan nilai `'all'`
- `{{ todos.length }}` = Tampilkan jumlah total todo
- `{{ pendingTodos.length }}` = Tampilkan jumlah todo yang pending
- `{{ completedTodos.length }}` = Tampilkan jumlah todo yang completed

### Styling Tombol Aktif
```html
:style="{ 
  fontWeight: filter === 'all' ? 'bold' : 'normal', 
  backgroundColor: filter === 'all' ? '#ddd' : '#fff' 
}"
```

- Jika `filter === 'all'`, tombol akan **tebal** dan background **abu-abu**
- Ini memberi visual feedback kepada user tombol mana yang sedang aktif

### List Todo yang Difilter
```html
<li v-for="todo in filteredTodos" :key="todo.id">
  <!-- Menampilkan todo berdasarkan filter -->
</li>
```

Alih-alih menampilkan `pendingTodos`, kita sekarang menampilkan `filteredTodos` yang dinamis berubah sesuai filter pilihan.

---

## 🔄 Alur Kerja Lengkap

1. **User klik tombol filter** → Tombol "Pending" diklik
2. **Action dijalankan** → `setFilter('pending')` dijalankan
3. **State diubah** → `filter` berubah dari `'all'` menjadi `'pending'`
4. **Getter recalculate** → `filteredTodos` menghitung ulang dan menampilkan hanya todo pending
5. **UI update** → Vue secara otomatis mengupdate tampilan dengan todo yang sudah difilter
6. **Tombol styling berubah** → Tombol "Pending" menjadi tebal dan background abu-abu

---

## 💡 Keuntungan Fitur Filter

1. **User Experience Lebih Baik** - Pengguna bisa fokus pada todo yang penting
2. **Produktivitas Meningkat** - Lebih mudah tracking mana yang sudah selesai, mana yang belum
3. **Interface Lebih Bersih** - Mengurangi clutter dengan menyembunyikan todo yang tidak relevan
4. **Scalability** - Saat todo semakin banyak, filter tetap memudahkan navigasi

---

## 🛠️ Teknologi yang Digunakan

- **Vue.js** - Framework untuk membuat reactive UI
- **Pinia** - State management untuk manage data aplikasi
- **Getters & Actions** - Cara Vue/Pinia menstruktur logika data

---

## 📝 Kesimpulan

Fitur filter mendemonstrasikan konsep fundamental dalam web development:
- **State Management** - Menyimpan kondisi aplikasi
- **Reactive Programming** - UI otomatis update saat data berubah
- **Component Composition** - Memisahkan logic (store) dari tampilan (component)

Dengan memahami konsep ini, Anda bisa membuat fitur-fitur serupa di aplikasi lain!
