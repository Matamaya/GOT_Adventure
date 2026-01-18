<template>
  <div id="app">
    <NavBar />
    <main class="main-content">
      <router-view />
    </main>
  </div>
</template>

<style scoped></style>
<script>
import NavBar from './components/NavBar.vue'

export default {
    name: "App",
    components: {
        NavBar
    }
}
</script>