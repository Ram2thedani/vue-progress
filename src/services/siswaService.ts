import type { Siswa } from "../models/Siswa";
const API_URL = "https://marhaspplg.my.id/api/siswa"

export async function getAllSiswa(): Promise<Siswa[]> {
    const res = await fetch(API_URL);
    const body = await res.json();
    return body.data as Siswa[];
    
}

// Fungsi untuk menyimpan siswa baru
export async function storeSiswa(payload: Omit<Siswa, "id">): Promise<Siswa> {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error("Gagal menyimpan data siswa");
  }

  const body = await res.json();
  return body.data;
}


export async function getSiswaById(id: number): Promise<Siswa | undefined> {
  const res = await fetch(`${API_URL}/${id}`);
  const body = await res.json();
  console.log("getSiswaById response:", body); // Debug line
  // Return body directly, not body.data
  return body as Siswa;
}

export async function updateSiswa(id: number, payload: Omit<Siswa, "id">): Promise<Siswa> {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    throw new Error("Gagal mengupdate data siswa");
  }

  const body = await res.json();
  return body.data;
}
// ...existing code...