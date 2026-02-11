<script setup>
    defineProps({
         nama: String,
         kelas: String,
         status: String,
    });

</script>

<template>
    <div>
        <h2>Nama Siswa :{{nama}} Kelas :{{ kelas }}</h2>
        <h3 v-if="status === '1'">
         Kehadiran : Hadir
        </h3>
        <h3 v-else-if="status ==='2'">
         Kehadiran : Izin
        </h3>
        <h3 v-else>
         Kehadiran : Alfa
        </h3>



    </div>
</template>
