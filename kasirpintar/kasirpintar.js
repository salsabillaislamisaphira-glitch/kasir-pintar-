let keranjang = [];

function tambahItem() {
    const nama  = document.getElementById('namaBarang').value;
    const harga = parseFloat(document.getElementById('hargaBarang').value);


    
    keranjang.push({ nama: nama, harga: harga });

    
    document.getElementById('namaBarang').value  = "";
    docum    
    if (nama.trim() === "" || isNaN(harga) || harga < 0) {
        alert("Mohon masukkan nama barang dan harga yang valid!");
        return;
    }
ent.getElementById('hargaBarang').value = "";

    updateTampilan();
}

function updateTampilan() {
    const tabel   = document.getElementById('tabelItem');
    let htmlTable = "";
    let subtotal  = 0;

    if (keranjang.length === 0) {
        tabel.innerHTML = `<tr><td colspan="3" class="text-center text-muted py-4">Belum ada barang di keranjang.</td></tr>`;
        document.getElementById('subtotal').innerText      = "Rp 0";
        document.getElementById('infoDiskon').innerText    = "Diskon (0%):";
        document.getElementById('potonganHarga').innerText = "- Rp 0";
        document.getElementById('totalBayar').innerText    = "Rp 0";
        return;
    }

    
    for (let i = 0; i < keranjang.length; i++) {
        htmlTable += `
            <tr>
                <td class="fw-medium">${i + 1}</td>
                <td>${keranjang[i].nama}</td>
                <td class="fw-medium">Rp ${keranjang[i].harga.toLocaleString('id-ID')}</td>
            </tr>
        `;
        subtotal += keranjang[i].harga;
    }

    tabel.innerHTML = htmlTable;

    
    let persenDiskon = 0;
    if (subtotal > 500000) {
        persenDiskon = 30;
    } else if (subtotal > 200000) {
        persenDiskon = 20;
    } else if (subtotal >= 100000) {
        persenDiskon = 10;
    }

    let potongan   = (persenDiskon / 100) * subtotal;
    let totalAkhir = subtotal - potongan;

    
    document.getElementById('subtotal').innerText =
        "Rp " + subtotal.toLocaleString('id-ID');
    document.getElementById('infoDiskon').innerText =
        "Diskon (" + persenDiskon + "%):";
    document.getElementById('potonganHarga').innerText =
        "- Rp " + potongan.toLocaleString('id-ID');
    document.getElementById('totalBayar').innerText =
        "Rp " + totalAkhir.toLocaleString('id-ID');
}