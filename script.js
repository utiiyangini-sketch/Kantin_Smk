let cart = [];

function add(nama, harga) {
  let item = cart.find(p => p.nama === nama);

  if (item) item.jumlah++;
  else cart.push({nama, harga, jumlah: 1});

  tampilkan();
}

function tampilkan() {
  let total = 0;
  let html = "";

  cart.forEach((item, i) => {
    total += item.harga * item.jumlah;
    html += `
      <p>${item.nama} - Rp ${item.harga.toLocaleString("id-ID")}
      <button onclick="ubah(${i},-1)">−</button>
      ${item.jumlah}
      <button onclick="ubah(${i},1)">+</button>
      <button onclick="hapus(${i})">X</button></p>`;
  });

  document.getElementById("items").innerHTML =
    html || "Belum ada pesanan";

  document.getElementById("total").innerText =
    "Rp " + total.toLocaleString("id-ID");
}

function ubah(i, angka) {
  cart[i].jumlah += angka;
  if (cart[i].jumlah <= 0) cart.splice(i, 1);
  tampilkan();
}

function hapus(i) {
  cart.splice(i, 1);
  tampilkan();
}

function checkout() {
  if (!cart.length) return alert("Keranjang masih kosong!");

  alert("Pesanan berhasil dibuat!");
  cart = [];
  tampilkan();
}

document.getElementById("search").oninput = function() {
  document.querySelectorAll(".product").forEach(p => {
    p.style.display = p.dataset.name.toLowerCase()
      .includes(this.value.toLowerCase()) ? "" : "none";
  });
};