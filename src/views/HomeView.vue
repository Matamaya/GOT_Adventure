<template>
  <div class="home-container">
    <div class="background-overlay"></div>

    <div class="hero-content">
      <div class="title-group">
        <h1 class="main-title">GAME <span class="small-of">OF</span> THRONES</h1>
        <br>
        <div class="subtitle-banner">
          <span class="banner-text">ONLY ONE CAN RULE</span>
        </div>
      </div>

      <p class="tagline">
        EL DESTINO DEL REINO CAE EN TUS MANOS<br>
      </p>
    </div>
  </div>
</template>

<script>
export default {
  name: "HomeView"
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700;900&family=Lato:wght@300;400&display=swap');

.home-container {
  position: relative;
  width: 100%;
  height: calc(100vh - 80px);
  /* 80px is navbar height */
  overflow: hidden;
  background-image: url('../assets/the iron throne.jpg');
  /* Local asset */
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
}

.background-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at center, rgba(0, 0, 0, 0.2) 0%, rgba(0, 0, 0, 0.8) 100%);
  pointer-events: none;
  z-index: 1;
}

.hero-content {
  position: relative;
  z-index: 2;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  transform: translateY(-20px);
}

.title-group {
  margin-bottom: 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.main-title {
  font-family: 'Cinzel', serif;
  font-size: 80px;
  font-weight: 400;
  color: #e0e0e0;
  text-transform: uppercase;
  letter-spacing: 2px;
  margin: 0;
  line-height: 1;
  background: linear-gradient(to bottom, #ffffff 0%, #a0a0a0 50%, #606060 100%);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 2px 5px rgba(0, 0, 0, 0.8));
}

.small-of {
  font-size: 40px;
  vertical-align: middle;
}

.subtitle-banner {
  background-image: linear-gradient(90deg, transparent 0%, #800000 20%, #800000 80%, transparent 100%);
  padding: 5px 60px;
  margin-top: -15px;
  position: relative;
}

/* Simulate the ragged brush edges if possible, or just use clean gradient for now */
.subtitle-banner::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 100%;
  height: 100%;
  background: url('https://upload.wikimedia.org/wikipedia/commons/thumb/f/f8/Stylized_brush_stroke.svg/1200px-Stylized_brush_stroke.svg.png');
  /* Very generic brush, might not work well. Layout pure CSS instead. */
  background-size: cover;
  opacity: 0.5;
  mix-blend-mode: multiply;
}

.banner-text {
  font-family: 'Cinzel', serif;
  color: #d4af37;
  /* Gold */
  font-size: 48px;
  font-weight: 700;
  letter-spacing: 5px;
  text-transform: uppercase;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
}

.tagline {
  font-family: 'Cinzel', serif;
  color: #fff;
  font-size: 24px;
  font-weight: 700;
  letter-spacing: 1px;
  line-height: 1.4;
  text-transform: uppercase;
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.9);
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .main-title {
    font-size: 40px;
  }

  .small-of {
    font-size: 20px;
  }

  .banner-text {
    font-size: 24px;
  }

  .tagline {
    font-size: 16px;
  }

  .navbar {
    padding: 0 15px;
  }

  .nav-center {
    display: none;
    /* Hide menu on mobile for now */
  }
}
</style>