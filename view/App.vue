<script setup>
  import navbar from '../src/components/navbar.vue';

  </script>

  <template>
     <div class="bg">
    <navbar />
    <div class="container mt-2">
      <router-view />
    </div>
  </div>
  </template>
