let autoincrement = 1;
let productArray = [];
let editIndex = -1; 

function saveForm() {
    const kodeProduk = editIndex === -1 ? `MD-00${autoincrement}` : productArray[editIndex].kodeProduk;
    const namaProduk = document.getElementById("nama-produk").value;
    const hargaProduk = document.getElementById("harga-produk").value;
    const satuan = document.getElementById("satuan").value;
    const kategori = document.getElementById("kategori").value;
    const url = document.getElementById("url").value;
    const stokAwal = document.getElementById("stok-awal").value;

    // Validasi input
    if (!namaProduk || !hargaProduk || !satuan || !kategori || !url || !stokAwal) {
        alert("Semua baris harus diisi!");
        return;
    }

    const produk = { kodeProduk, namaProduk, hargaProduk, satuan, kategori, url, stokAwal };

    if (editIndex === -1) {
        productArray.push(produk);
        autoincrement++;
    } else {
        productArray[editIndex] = produk;
        editIndex = -1;
    }

    clearForm();
    rendertable();
}

function rendertable() {
    const tablebody = document
        .getElementById("productTable")
        .getElementsByTagName("tbody")[0];
    tablebody.innerHTML = "";

    productArray.forEach((produk, index) => {
        const row = tablebody.insertRow();

        row.innerHTML = `<td>${index + 1}</td>
                         <td>${produk.kodeProduk}</td>
                         <td>${produk.namaProduk}</td>
                         <td>${produk.hargaProduk}</td>
                         <td>${produk.satuan}</td>
                         <td>${produk.kategori}</td>
                         <td><img src="${produk.url}" alt="Gambar Produk" width="50"></td>
                         <td class="${produk.stokAwal < 5 ? 'red-background' : ''}">${produk.stokAwal}</td>
                         <td>
                         <button onclick="editproduk(${index})">Edit</button>
                         <button onclick="deleteProduk(${index})">Hapus</button>
                         </td>
                        `;
    });
}

function deleteProduk(index) {
    productArray.splice(index, 1); 
    updateKodeProduk();
    rendertable();
}

function editproduk(index) {
    const produk = productArray[index];
    document.getElementById("kode-produk").value = produk.kodeProduk;
    document.getElementById("nama-produk").value = produk.namaProduk;
    document.getElementById("harga-produk").value = produk.hargaProduk;
    document.getElementById("satuan").value = produk.satuan;
    document.getElementById("kategori").value = produk.kategori;
    document.getElementById("url").value = produk.url;
    document.getElementById("stok-awal").value = produk.stokAwal;
    editIndex = index; 
}

function updateKodeProduk() {
    productArray.forEach((produk, index) => {
        produk.kodeProduk = `MD-000${index + 1}`;
    });
    autoincrement = productArray.length + 1; 
}

function clearForm() {
    document.getElementById("kode-produk").value = "";
    document.getElementById("nama-produk").value = "";
    document.getElementById("harga-produk").value = "";
    document.getElementById("satuan").value = "";
    document.getElementById("kategori").value = "";
    document.getElementById("url").value = "";
    document.getElementById("stok-awal").value = "";
    editIndex = -1; 
}