# Challenge 32: Select All Products

## Tujuan

Bangun komponen pemilihan produk dari nol dengan urutan berikut:

1. Menyimpan ID produk yang dipilih.
2. Membuat checkbox produk menjadi controlled.
3. Menambah atau menghapus satu pilihan.
4. Menghitung apakah semua produk dipilih.
5. Menghubungkan checkbox `Select All`.
6. Menghitung dan menampilkan selected count.
7. Menampilkan nama produk yang dipilih.
8. Menangani produk kosong.
9. Menambahkan `indeterminate` untuk pilihan sebagian.

README ini sengaja memberikan nama variabel, fungsi, dan nilai awal yang disarankan. Kamu tetap harus menuliskan logikanya sendiri.

---

## Langkah 1: siapkan state pilihan

### Instruksi

Di dalam `SelectAllProducts`, tambahkan state:

- Nama state: `selectedIds`
- Nama setter: `setSelectedIds`
- Nilai awal: `new Set<string>()`
- Jenis state: `Set<string>`

Karena state menyimpan ID produk, gunakan ID unik `id`, bukan nama atau objek `Product`.

Contoh struktur keputusan awal:

```text
selectedIds = new Set()
```

Jika Keyboard dipilih:

```text
selectedIds = new Set(['1'])
```

Jika Keyboard dan Monitor dipilih:

```text
selectedIds = new Set(['1', '3'])
```

### Alasan

`selectedIds` memisahkan:

- Data produk yang berasal dari props.
- Status pilihan milik pengguna.

Jika nama atau harga produk diperbarui, pilihan tetap mengikuti ID produk.

ID juga menjadi payload yang akan dikirim ke API saat melakukan bulk action di aplikasi nyata.

### Pengecekan

- Awalnya tidak ada ID dalam state.
- Tidak ada produk yang dipilih.
- Seluruh checkbox produk belum checked.
- Tidak ada state terpisah untuk menyimpan nama atau count.

---

## Langkah 2: buat kondisi untuk satu checkbox produk

### Instruksi

Untuk setiap checkbox produk, hitung kondisi controlled:

- Variabel kondisi: `isSelected`
- Nilai: `true` jika `selectedIds.has(product.id)`.
- Nilai: `false` jika `selectedIds` tidak memiliki `product.id`.

Pada proses render, setiap checkbox harus menggunakan variabel tersebut sebagai nilai `checked`.

### Contoh alur berpikir

Untuk produk:

```text
product.id = '1'
selectedIds = new Set(['1', '3'])
isSelected = true
```

Untuk produk:

```text
product.id = '2'
selectedIds = new Set(['1', '3'])
isSelected = false
```

### Alasan

Checkbox harus menampilkan status berdasarkan React state, bukan berdasarkan perubahan visual browser.

Dengan controlled checkbox:

- State menjadi satu sumber kebenaran.
- Individual selection dan Select All dapat menghitung state yang sama.
- Hasil render dapat diprediksi setelah state diperbarui.

### Pengecekan

Aktifkan test:

- `starts with all checkboxes unchecked`

Pada tahap ini, semua checkbox harus memiliki `checked=false`.

---

## Langkah 3: buat fungsi menambah atau menghapus satu pilihan

### Instruksi

Buat fungsi:

- Nama fungsi: `toggleProduct`
- Parameter: `id`
- Jenis parameter: `string`
- Hasil: membuat state `selectedIds` yang baru

Fungsi ini dipanggil dari `onChange` checkbox produk.

Logic yang harus dipikirkan:

1. Terima `id` produk.
2. Periksa apakah `id` sudah ada di `selectedIds`.
3. Jika belum ada, tambahkan ID ke state.
4. Jika sudah ada, hapus ID dari state.
5. Gunakan state sebelumnya untuk menghasilkan state baru.

### State sebelum toggle

```text
selectedIds = new Set()
toggleProduct('1')
selectedIds = new Set(['1'])
```

```text
selectedIds = new Set(['1'])
toggleProduct('1')
selectedIds = new Set()
```

```text
selectedIds = new Set(['1', '3'])
toggleProduct('2')
selectedIds = new Set(['1', '2', '3'])
```

```text
selectedIds = new Set(['1', '2', '3'])
toggleProduct('2')
selectedIds = new Set(['1', '3'])
```

### Alasan menggunakan functional update

Gunakan setter berdasarkan state sebelumnya agar tidak bergantung pada snapshot lama.

Konsepnya:

```text
state lama -> salin Set lama -> ubah salinan -> set state baru
```

Set lama tidak boleh dimutasi secara langsung.

### Pengecekan

Aktifkan test:

- `allows selecting an individual product`

Kemudian juga periksa secara manual:

- Klik Keyboard menghasilkan Keyboard checked.
- Klik Keyboard lagi menghasilkan Keyboard unchecked.
- Klik dua produk menghasilkan dua checkbox checked.

Jangan lanjut ke Select All sebelum alur individual ini stabil.

---

## Langkah 4: hitung apakah semua produk dipilih

### Instruksi

Di setiap render, buat dua variabel turunan:

1. `visibleIds`
2. `allSelected`

### Buat `visibleIds`

- Nama variabel: `visibleIds`
- Nilai awal per render: semua `id` dari `products`
- Sumber data: props `products`

Gunakan hasil `map()` untuk menghasilkan array ID.

Contoh:

```text
visibleIds = ['1', '2', '3']
```

### Buat `allSelected`

- Nama variabel: `allSelected`
- Jenis hasil: `boolean`
- Nilai: `true` jika semua ID dalam `visibleIds` ada dalam `selectedIds`
- Nilai: `false` jika minimal satu ID tidak ada dalam `selectedIds`

Tambahkan pengecekan bahwa `visibleIds` tidak kosong. Jika array produk kosong, `allSelected` tidak boleh menjadi `true`.

### Alur contoh

```text
visibleIds = ['1', '2', '3']
selectedIds = new Set(['1'])
allSelected = false
```

```text
visibleIds = ['1', '2', '3']
selectedIds = new Set(['1', '2'])
allSelected = false
```

```text
visibleIds = ['1', '2', '3']
selectedIds = new Set(['1', '2', '3'])
allSelected = true
```

```text
visibleIds = []
selectedIds = new Set()
allSelected = false
```

### Alasan

`allSelected` adalah nilai turunan, bukan state.

Jangan membuat state seperti:

```text
const [isAllSelected, setIsAllSelected] = useState(false)
```

karena nilai tersebut dapat menjadi tidak sinkron ketika checkbox individual berubah.

Setiap render akan menghitung ulang:

```text
status pilihan terbaru -> allSelected terbaru
```

### Pengecekan

Aktifkan test:

- `automatically checks Select All when every product is selected individually`
- `automatically unchecks Select All when one product is deselected`

Jangan menyimpan hasil ini ke state terpisah.

---

## Langkah 5: buat fungsi Select All

### Instruksi

Buat fungsi:

- Nama fungsi: `toggleAllVisible`
- Parameter: tidak perlu parameter
- Membaca: `visibleIds`
- Membaca: `allSelected`
- Mengubah: `setSelectedIds`

Gunakan `onChange` dari checkbox `Select All` untuk memanggil fungsi ini.

### Kondisi pertama: `allSelected === true`

Jika semua produk sudah dipilih:

1. Ambil state pilihan lama.
2. Buat salinan `Set` pilihan lama.
3. Hapus setiap ID yang ada dalam `visibleIds`.
4. Simpan salinan `Set` baru ke `setSelectedIds`.

Contoh:

```text
visibleIds = ['1', '2', '3']
selectedIds = new Set(['1', '2', '3'])
hasil = new Set()
```

### Kondisi kedua: `allSelected === false`

Jika belum semua produk dipilih:

1. Ambil state pilihan lama.
2. Buat salinan `Set` pilihan lama.
3. Tambahkan setiap ID dari `visibleIds` jika ID belum ada.
4. Simpan salinan `Set` baru ke `setSelectedIds`.
5. Pilihan dari ID lain tidak boleh ikut dihapus.

Contoh:

```text
visibleIds = ['1', '2', '3']
selectedIds = new Set(['1'])
hasil = new Set(['1', '2', '3'])
```

Contoh untuk pagination:

```text
visibleIds = ['1', '2', '3']
selectedIds = new Set(['10', '11'])
hasil = new Set(['10', '11', '1', '2', '3'])
```

Data contoh `10` dan `11` menunjukan bahwa Select All hanya mengubah data yang terlihat saat ini.

### Alasan

Handler harus membaca dua kemungkinan:

- Dari checked ke unchecked.
- Dari unchecked atau partial ke checked.

Mengubah state pilihan menjadi `new Set()` pada setiap klik tidak cukup untuk aplikasi dengan pagination atau filter.

### Pengecekan

Aktifkan test:

- `selects all products when Select All is checked`
- `deselects all products when Select All is unchecked`

Urutan yang harus terjadi:

```text
klik pertama Select All -> semua checkbox produk checked
klik kedua Select All -> semua checkbox produk unchecked
```

---

## Langkah 6: buat checkbox Select All menjadi controlled

### Instruksi

Tambahkan dua prop penting pada checkbox `Select All`:

- `checked={allSelected}`
- `onChange={toggleAllVisible}`

Variabel `allSelected` berasal dari perhitungan pada Langkah 4.

Tambahkan `id='select-all'` dan hubungkan dengan label:

- `label htmlFor='select-all'`
- Label teks: `Select All`

### Urutan sinkronisasi

```text
klik produk
-> toggleProduct memperbarui selectedIds
-> render ulang
-> visibleIds dihitung ulang
-> allSelected dihitung ulang
-> Select All diperbarui
-> checkbox individual diperbarui
-> count dan nama diperbarui
```

### Pengecekan

Pastikan checkbox Select All:

- `false` saat tidak ada pilihan.
- `false` saat hanya sebagian pilihan.
- `true` saat seluruh produk dipilih.
- Dapat dibatalkan dari kondisi checked.

---

## Langkah 7: hitung `someSelected`

### Instruksi

Buat variabel turunan:

- Nama: `someSelected`
- Jenis: `boolean`
- Nilai: `true` jika minimal satu produk terlihat dipilih dan belum semua dipilih
- Nilai: `false` untuk kondisi lain

Rumus yang harus kamu susun:

```text
minimal satu visible ID ada dalam selectedIds
&&
allSelected === false
```

Contoh:

```text
visibleIds = ['1', '2', '3']
selectedIds = new Set()
someSelected = false
```

```text
visibleIds = ['1', '2', '3']
selectedIds = new Set(['1'])
someSelected = true
```

```text
visibleIds = ['1', '2', '3']
selectedIds = new Set(['1', '2', '3'])
someSelected = false
```

### Alasan

`someSelected` dipakai untuk native indeterminate state.

Jangan menyimpan kondisi ini sebagai state terpisah karena statusnya dapat dihitung dari `selectedIds` dan `visibleIds`.

---

## Langkah 8: tambahkan ref untuk indeterminate

### Instruksi

Buat variabel ref:

- Nama: `selectAllRef`
- Elemen target: checkbox `Select All`
- Dibutuhkan oleh: properti DOM `indeterminate`

Di checkbox `Select All`:

- Pasang ref ke checkbox.
- Sinkronkan nilai `selectAllRef.current.indeterminate` dengan `someSelected`.

Karena `indeterminate` adalah properti DOM, sinkronisasinya harus dilakukan setelah render.

### Urutan logika

1. Hitung `someSelected`.
2. Ambil elemen checkbox dari ref.
3. Set properti `indeterminate`.
4. Jalankan sinkronisasi setiap kali `someSelected` berubah.

Nilai akhir:

```text
0 pilihan: indeterminate = false
1 atau 2 pilihan: indeterminate = true
3 pilihan: indeterminate = false
```

### Alasan

React tidak cukup mengandalkan prop HTML biasa untuk state indeterminate browser.

`indeterminate` adalah state visual native yang perlu diatur pada DOM element secara langsung.

### Pengecekan

Tambahkan test:

```text
it('sets Select All to indeterminate when only some products are selected')
```

Urutan test:

1. Klik checkbox Keyboard.
2. Ambil checkbox `Select All`.
3. Pastikan `checked === false`.
4. Pastikan `indeterminate === true`.

Tambahkan test kedua untuk memastikan indeterminate:

- Menjadi `false` setelah seluruh produk dipilih.
- Menjadi `false` setelah seluruh pilihan dibatalkan.

---

## Langkah 9: hitung selected count

### Instruksi

Buat variabel:

- Nama: `selectedProducts`
- Nilai: daftar produk yang `id`-nya ada dalam `selectedIds`

Kemudian buat variabel:

- Nama: `selectedCount`
- Nilai: `selectedProducts.length`

Render nilai `selectedCount` pada elemen dengan:

```text
data-testid='selected-count'
```

### Contoh hasil

```text
selectedIds = new Set()
selectedCount = 0
```

```text
selectedIds = new Set(['1'])
selectedCount = 1
```

```text
selectedIds = new Set(['1', '3'])
selectedCount = 2
```

### Alasan tidak menyimpan count sebagai state

Jumlah pilihan harus selalu berasal dari pilihan aktual.

Jika menyimpan count sebagai state terpisah, setiap handler harus mengubah dua state:

- `selectedIds`
- `selectedCount`

Hal itu meningkatkan kemungkinan jumlah dan checkbox menjadi tidak sinkron.

### Pengecekan

Aktifkan test:

- `displays zero as the selected count initially`
- `updates the selected count when a product is selected`

Pastikan test count hanya menghitung produk yang benar-benar ada dalam props.

---

## Langkah 10: tampilkan nama produk yang dipilih

### Instruksi

Gunakan variabel `selectedProducts` dari Langkah 9.

Render wadah dengan:

```text
data-testid='selected-products'
```

Di dalam wadah tersebut:

- Gunakan `.map()`.
- Render `product.name`.
- Gunakan `product.id` sebagai `key`.

Contoh pilihan:

```text
selectedIds = new Set(['1', '3'])
```

Hasil render:

```text
Keyboard
Monitor
```

Mouse tidak boleh muncul.

### Alasan

State menyimpan ID agar:

- Nama tidak di-duplikasi.
- Data nama selalu berasal dari props terbaru.
- Count dan nama didasarkan pada sumber pilihan yang sama.

Jangan menyimpan `selectedNames` sebagai state terpisah.

### Pengecekan

Aktifkan test:

- `displays the names of selected products`

Test harus memeriksa bahwa:

- Keyboard muncul.
- Monitor muncul.
- Mouse tidak muncul.

---

## Langkah 11: tangani empty state

### Instruksi

Jika `products.length === 0`, render:

```text
No products available.
```

Pada kondisi ini:

- Tidak boleh ada daftar produk.
- Tidak boleh ada checkbox `Select All`.
- Tidak boleh ada `allSelected=true`.
- Tidak boleh ada selected count yang menyesatkan.

Urutan render yang disarankan:

1. Periksa `products.length`.
2. Jika nol, render empty state dan hentikan UI normal.
3. Jika tidak nol, render checkbox dan daftar produk.

### Alasan

Jika array kosong tetapi komponen tetap menghitung:

```text
every(...) === true
```

checkbox akan dapat dianggap checked meskipun tidak ada item.

`allSelected` harus memiliki pengecekan panjang array agar empty state tidak dihitung sebagai semua produk dipilih.

### Pengecekan

Aktifkan test:

- `displays an empty message when there are no products`
- `does not display the Select All checkbox when there are no products`

---

## Langkah 12: buka test satu per satu

Jangan menghapus seluruh `it.skip` sekaligus.

Urutan pembukaan yang disarankan:

### Kelompok 1: dasar render

Aktifkan:

- `renders the Select All checkbox`
- `renders a checkbox for each product`

### Kelompok 2: state awal

Aktifkan:

- `starts with all checkboxes unchecked`
- `displays zero as the selected count initially`

### Kelompok 3: pilihan individual

Aktifkan:

- `allows selecting an individual product`
- `updates the selected count when a product is selected`
- `displays the names of selected products`

### Kelompok 4: Select All

Aktifkan:

- `selects all products when Select All is checked`
- `deselects all products when Select All is unchecked`

### Kelompok 5: sinkronisasi

Aktifkan:

- `automatically checks Select All when every product is selected individually`
- `automatically unchecks Select All when one product is deselected`

### Kelompok 6: empty state

Aktifkan:

- `displays an empty message when there are no products`
- `does not display the Select All checkbox when there are no products`

### Kelompok 7: indeterminate

Tambahkan test baru untuk:

- Pilihan sebagian.
- Semua pilihan dipilih.
- Semua pilihan dibatalkan.

---

## Langkah 13: gunakan operasi `Set`

Gunakan operasi berikut untuk mengubah state pilihan:

- Periksa dengan `.has()`.
- Tambahkan dengan `.add()`.
- Hapus dengan `.delete()`.
- Salin Set lama dengan `new Set(prev)`.
- Jangan mutasi `prev` secara langsung.

Gunakan `Set` karena pencarian ID tidak bergantung pada posisi dan duplikasi ID otomatis dihindari.

---

## Cara menjalankan test

Di root project:

```bash
npm.cmd run test:run -- src/components/32-select-all-products/SelectAllProducts.test.tsx
```

Jika satu test gagal:

1. Catat nama test yang gagal.
2. Catat aksi yang dilakukan test.
3. Catat nilai state sebelum aksi.
4. Catat nilai state setelah aksi.
5. Periksa state mana yang belum sinkron.
6. Perbaiki satu handler atau satu variabel turunan.
7. Jalankan test lagi.

---

## Checklist selesai

- [ ] `selectedIds` ada dan bernilai awal `new Set<string>()`.
- [ ] `toggleProduct(id)` menambah atau menghapus ID.
- [ ] Checkbox produk menggunakan nilai `checked` dari state.
- [ ] `visibleIds` dibentuk dari props.
- [ ] `allSelected` dihitung, bukan disimpan sebagai state.
- [ ] `toggleAllVisible` mengubah semua ID yang terlihat.
- [ ] Checkbox `Select All` menggunakan `checked={allSelected}`.
- [ ] `someSelected` dihitung dari pilihan aktual.
- [ ] Checkbox `Select All` memiliki ref untuk indeterminate.
- [ ] `selectedProducts` dihitung dari props dan state.
- [ ] `selectedCount` berasal dari `selectedProducts.length`.
- [ ] Nama produk dipilih berasal dari `selectedProducts`.
- [ ] Empty state tidak menampilkan checkbox.
- [ ] Seluruh test dasar lulus.

## Konsep yang dipelajari

- `useState`.
- Controlled checkbox.
- Functional state update.
- Immutable `Set` update.
- Derived state.
- `map`, `filter`, `Set.has`, `Set.add`, `Set.delete`, dan `some`.
- DOM ref.
- Native indeterminate checkbox.
- Conditional rendering.
- Accessible label.
