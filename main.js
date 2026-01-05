import {
  getAllATK,
  createATK,
  updateATK,
  deleteATK
} from "./api.js";

const table = document.getElementById("atkTable");
const form = document.getElementById("atkForm");
const errorMsg = document.getElementById("errorMsg");
const submitBtn = document.getElementById("submitBtn");

const idInput = document.getElementById("atkId");
const namaInput = document.getElementById("nama");
const jenisInput = document.getElementById("jenis");
const qtyInput = document.getElementById("qty");

async function loadData() {
  table.innerHTML = "";
  const data = await getAllATK();

  data.forEach(item => {
    table.innerHTML += `
      <tr>
        <td class="border p-2">${item.nama}</td>
        <td class="border p-2">${item.jenis}</td>
        <td class="border p-2">${item.qty}</td>
        <td class="border p-2 space-x-2">
          <button onclick="edit(${item.id})" class="text-blue-600">Ubah</button>
          <button onclick="hapus(${item.id})" class="text-red-600">Hapus</button>
        </td>
      </tr>
    `;
  });
}

form.onsubmit = async e => {
  e.preventDefault();
  errorMsg.textContent = "";

  const data = {
    nama: namaInput.value,
    jenis: jenisInput.value,
    qty: qtyInput.value
  };

  try {
    if (idInput.value) {
      await updateATK(Number(idInput.value), data);
      submitBtn.textContent = "Tambah";
      idInput.value = "";
    } else {
      await createATK(data);
    }

    form.reset();
    loadData();
  } catch (err) {
    errorMsg.textContent = err.message;
  }
};

window.edit = async id => {
  const data = await getAllATK();
  const item = data.find(i => i.id === id);

  idInput.value = item.id;
  namaInput.value = item.nama;
  jenisInput.value = item.jenis;
  qtyInput.value = item.qty;
  submitBtn.textContent = "Simpan Perubahan";
};

window.hapus = async id => {
  const confirmBox = confirm("Yakin ingin menghapus item ini?");
  if (!confirmBox) return;

  await deleteATK(id);
  loadData();
};

loadData();
