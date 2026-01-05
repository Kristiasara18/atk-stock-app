let atkDB = [
  { id: 1, nama: "Pulpen Gel Hitam", jenis: "Alat Tulis", qty: 50 },
  { id: 2, nama: "Kertas HVS A4", jenis: "Kertas", qty: 100 }
];

let lastId = 2;

const delay = (ms = 500) => new Promise(res => setTimeout(res, ms));

function validateATK(data) {
  if (!data.nama || !data.jenis) {
    throw new Error("Nama dan jenis wajib diisi");
  }
  if (isNaN(data.qty) || data.qty < 0) {
    throw new Error("Qty harus berupa angka positif");
  }
}

export async function getAllATK() {
  await delay();
  return [...atkDB];
}

export async function getATKById(id) {
  await delay();
  const item = atkDB.find(i => i.id === id);
  if (!item) throw new Error("Item tidak ditemukan");
  return item;
}

export async function createATK(data) {
  await delay();
  validateATK(data);

  const newItem = {
    id: ++lastId,
    nama: data.nama,
    jenis: data.jenis,
    qty: Number(data.qty)
  };

  atkDB.push(newItem);
  return newItem;
}

export async function updateATK(id, data) {
  await delay();
  validateATK(data);

  const index = atkDB.findIndex(i => i.id === id);
  if (index === -1) throw new Error("Item tidak ditemukan");

  atkDB[index] = { ...atkDB[index], ...data, qty: Number(data.qty) };
  return atkDB[index];
}

export async function deleteATK(id) {
  await delay();
  atkDB = atkDB.filter(i => i.id !== id);
  return { message: "Item berhasil dihapus" };
}
