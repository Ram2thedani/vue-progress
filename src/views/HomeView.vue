<script setup lang="ts">
import { ref, onMounted } from "vue";
import type { Siswa } from "../models/Siswa";
import { getAllSiswa } from "../services/siswaService";

const siswaList = ref<Siswa[]>([]);

async function loadData() {
  siswaList.value = await getAllSiswa();
}

onMounted(loadData);
</script>

<template>
  <div>
    <h1>Data Siswa</h1>
    <router-link to="/create" class="btn btn-green">Tambah</router-link>

    <div class="card-container">
      <div v-for="siswa in siswaList" :key="siswa.id" class="card">
        <p><strong>Nama: </strong>{{ siswa.nama }}</p>
        <p><strong>Kelas: </strong>{{ siswa.kelas }}</p>
        <p><strong>Jenis Kelamin: </strong>{{ siswa.jenis_kelamin }}</p>
        <p><strong>Alamat: </strong>{{ siswa.alamat }}</p>

        <div class="actions">
          <router-link :to="`/edit/${siswa.id}`" class="btn btn-yellow">
            Edit
          </router-link>
          <button class="btn btn-red">
            Hapus
          </button>
        </div>
        
      </div>
    </div>
  </div>
</template>

<style scoped>
.actions {
  margin-top: 1rem;
  display: flex;
  gap: 0.5rem;
}

.btn {
  padding: 0.4rem 0.8rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
}

.btn-green {
  background: #4caf50;
  color: white;
}

.btn-yellow {
  background: #fbc02d;
  color: black;
}

.btn-red {
  background: #e53935;
  color: white;
}
</style>
