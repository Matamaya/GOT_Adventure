<template>
  <nav class="navbar">
    <div class="nav-left">
      <div class="logo-container">
        <!-- Placeholder for Logo -->
        <div class="logo-text">
          <span>GAME OF THRONES</span>
          <span class="bad-text">GAME</span>
        </div>
      </div>
    </div>

    <div class="nav-center">
      <ul class="nav-links">
        <li class="nav-item active">
          <router-link to="/">PRINCIPAL</router-link>
          <div class="gold-decoration"></div>
        </li>
        <li class="nav-item"><a href="#">INFORMACIÓN DEL JUEGO</a></li>
      </ul>
    </div>

    <div class="nav-right">
      <router-link to="/game" class="start-game-btn">
        INICIAR JUEGO
      </router-link>
    </div>
  </nav>
</template>

<script>
export default {
  name: "NavBar"
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&family=Lato:wght@400;700&display=swap');

.navbar {
  width: 100%;
  height: 80px;
  background-color: #000;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 40px;
  border-bottom: 2px solid #1a1a1a;
  position: relative;
  z-index: 100;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.8);
  font-family: 'Cinzel', serif;
}

.nav-left {
  flex: 0 0 auto;
}

.logo-text {
  display: flex;
  flex-direction: column;
  line-height: 1;
  color: #fff;
  font-weight: 700;
  text-align: center;
}

.logo-text span:first-child {
  font-size: 14px;
  letter-spacing: 1px;
  color: #c0c0c0;
}

.logo-text .bad-text {
  font-size: 10px;
  letter-spacing: 2px;
  color: #aaa;
}

.nav-center {
  flex: 1;
  display: flex;
  justify-content: center;
}

.nav-links {
  display: flex;
  list-style: none;
  gap: 25px;
  margin: 0;
  padding: 0;
  align-items: center;
}

.nav-item {
  position: relative;
}

.nav-item a {
  text-decoration: none;
  color: #b0b0b0;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  transition: color 0.3s ease;
  font-family: 'Cinzel', serif;
}

.nav-item a:hover {
  color: #fff;
  text-shadow: 0 0 5px rgba(255, 255, 255, 0.5);
}

.nav-item.active a {
  color: #d4af37;
  /* Gold */
}

/* Gold decoration under active link */
.gold-decoration {
  display: none;
  position: absolute;
  bottom: -15px;
  /* Adjust based on navbar height */
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  height: 2px;
  background: linear-gradient(90deg, transparent, #d4af37, transparent);
}

.nav-item.active .gold-decoration {
  display: block;
}

.nav-item.active .gold-decoration::before {
  content: '♦';
  position: absolute;
  top: -5px;
  left: 50%;
  transform: translateX(-50%);
  color: #d4af37;
  font-size: 8px;
}

.nav-right {
  flex: 0 0 auto;
}

.start-game-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(180deg, #5a0000 0%, #300000 100%);
  border: 1px solid #8B0000;
  color: #fff;
  text-decoration: none;
  padding: 10px 30px;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 1px;
  text-transform: uppercase;
  position: relative;
  transition: all 0.3s ease;
  box-shadow: 0 0 10px rgba(139, 0, 0, 0.5);
}

.start-game-btn::before {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  right: 2px;
  bottom: 2px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  pointer-events: none;
}

.start-game-btn:hover {
  background: linear-gradient(180deg, #7a0000 0%, #4a0000 100%);
  box-shadow: 0 0 15px rgba(255, 0, 0, 0.6);
  transform: translateY(-1px);
}
</style>