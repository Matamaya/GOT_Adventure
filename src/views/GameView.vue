<template>
    <div class="game-view-container">
        <div class="frame-border">

            <!-- Content Wrapper -->
            <div class="content-wrapper">

                <!-- Left Panel: Narrative & Game Logic -->
                <div class="left-panel">
                    <div class="header-section">
                        <h4 class="sub-header">INFORMACIÓN DEL JUEGO</h4>
                        <h1 class="main-header">{{ currentScene.title || 'HISTORIA' }}</h1>
                        <div class="separator">
                            <span class="separator-icon">❖</span>
                        </div>
                    </div>

                    <div class="story-text-area">
                        <template v-if="!currentScene.isEnding">
                            <p class="narrative-paragraph">
                                {{ currentScene.textParts[0] }}

                                <!-- Drop Zone 0 -->
                                <span class="drop-zone" :class="{ 'filled': droppedItems[0], 'error': errors[0] }"
                                    @dragover="onDragOver" @drop="onDrop($event, 0, 'location')">
                                    <span v-if="droppedItems[0]" class="dropped-item">
                                        {{ droppedItems[0].label }}
                                    </span>
                                    <span v-else class="placeholder-text">
                                        [ UBICACIÓN ]
                                    </span>
                                </span>

                                {{ currentScene.textParts[1] }}

                                <!-- Drop Zone 1 -->
                                <span class="drop-zone" :class="{ 'filled': droppedItems[1], 'error': errors[1] }"
                                    @dragover="onDragOver" @drop="onDrop($event, 1, 'leader')">
                                    <span v-if="droppedItems[1]" class="dropped-item">
                                        {{ droppedItems[1].label }}
                                    </span>
                                    <span v-else class="placeholder-text">
                                        [ LÍDER ]
                                    </span>
                                </span>

                                {{ currentScene.textParts[2] }}
                            </p>
                        </template>

                        <template v-else>
                            <div class="ending-text">
                                <p class="narrative-paragraph">"{{ currentScene.textParts[0] }}"</p>

                                <div class="restart-container">
                                    <button class="action-btn primary-btn" @click="reiniciarJuego">
                                        JUGAR DE NUEVO
                                    </button>
                                </div>
                            </div>
                        </template>
                    </div>

                    <!-- Inventory Section (Only if not ending) -->
                    <div v-if="!currentScene.isEnding" class="inventory-section">
                        <div class="items-grid">
                            <div v-for="item in currentScene.items" :key="item.id" :draggable="true"
                                @dragstart="onDragStart($event, item)" class="draggable-item" :class="item.type">
                                <div class="item-icon">{{ item.icon }}</div>
                                <div class="item-label">{{ item.label }}</div>
                            </div>
                        </div>
                    </div>

                    <!-- Action Buttons -->
                    <div v-if="!currentScene.isEnding" class="actions-footer">
                        <button class="action-btn text-btn" @click="limpiarTablero">Restablecer</button>
                        <button class="action-btn primary-btn" @click="confirmarSeleccion">CONFIRMAR DESTINO</button>
                    </div>
                </div>

                <!-- Right Panel: Image Display -->
                <div class="right-panel">
                    <div class="image-frame">
                        <img :src="currentDisplayImage" alt="Scene Visualization" class="scene-img" />
                        <!-- Texture overlay -->
                        <div class="texture-overlay"></div>

                        <!-- Map markers decoration (static for now to match look) -->
                        <div v-if="!currentScene.isEnding" class="map-decorations">
                            <!-- Simple decorative elements resembling map pins -->
                            <div class="map-pin pin-1"></div>
                            <div class="map-pin pin-2"></div>
                            <div class="map-pin pin-3"></div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { storyData } from '../stores/story.js';

// --- ESTADO ---
const currentSceneId = ref('start');
const droppedItems = ref({}); // Guarda { 0: Objeto, 1: Objeto }
const errors = ref({}); // Guarda { 0: Boolean, 1: Boolean }

// --- COMPUTADOS ---
const currentScene = computed(() => {
    return storyData[currentSceneId.value] || storyData['start'];
});

const currentDisplayImage = computed(() => {
    // Si la escena tiene imagen, usala. Si no, usa placeholder.
    if (currentScene.value.image) {
        // Mapeo rápido improvisado para demo visual con assets web ya que los locales pueden fallar
        if (currentScene.value.id === 'night_king_ending') return 'https://images.unsplash.com/photo-1519074069444-1ba4fff66d16?q=80&w=2574&auto=format&fit=crop';
        if (currentScene.value.id === 'stark_ending') return 'https://images.unsplash.com/photo-1505761671935-60b3a7427bad?q=80&w=2670&auto=format&fit=crop';
        if (currentScene.value.id === 'targaryen_ending') return 'https://images.unsplash.com/photo-1468657988500-aca2be09f4c6?q=80&w=2670&auto=format&fit=crop';
    }
    // Default Map Image for 'start'
    return 'https://i.pinimg.com/originals/94/a3/59/94a359286eb8b7c41eb4318c353d9e0d.jpg';
});

// --- LÓGICA DRAG & DROP ---
const onDragStart = (evt, item) => {
    if (!item) return;
    evt.dataTransfer.dropEffect = 'move';
    evt.dataTransfer.effectAllowed = 'move';
    evt.dataTransfer.setData('itemData', JSON.stringify(item));
};

const onDragOver = (evt) => {
    evt.preventDefault();
};

const onDrop = (evt, gapIndex, requiredType) => {
    evt.preventDefault();
    const rawData = evt.dataTransfer.getData('itemData');
    if (!rawData) return;

    const item = JSON.parse(rawData);

    if (item.type === requiredType) {
        droppedItems.value[gapIndex] = item;
        errors.value[gapIndex] = false;
    } else {
        alert(`❌ Solo puedes colocar ${requiredType === 'location' ? 'una Ubicación' : 'un Líder'} aquí.`);
    }
};

// --- ACCIONES DEL JUEGO ---
const limpiarTablero = () => {
    droppedItems.value = {};
    errors.value = {};
};

const confirmarSeleccion = () => {
    let hasError = false;
    const requiredGaps = [0, 1];

    requiredGaps.forEach(gapId => {
        if (!droppedItems.value[gapId]) {
            errors.value[gapId] = true;
            hasError = true;
        }
    });

    if (hasError) return;

    const leader = droppedItems.value[1];

    if (leader.id === 'cersei') {
        changeScene('night_king_ending');
        return;
    }

    const nextSceneKey = currentScene.value.outcomes[leader.id];
    if (nextSceneKey) {
        changeScene(nextSceneKey);
    } else {
        console.error("No hay final definido para:", leader.id);
    }
};

const changeScene = (sceneId) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    limpiarTablero();
    currentSceneId.value = sceneId;
};

const reiniciarJuego = () => {
    changeScene('start');
};
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&family=Metamorphous&family=Lato:wght@300;400;700&display=swap');

/* Main Container */
.game-view-container {
    min-height: calc(100vh - 80px);
    /* Adjust for navbar */
    background-color: #050505;
    padding: 40px;
    display: flex;
    justify-content: center;
    align-items: center;
    background-image: url('https://www.transparenttextures.com/patterns/dark-matter.png');
}

/* Golden Frame Border */
.frame-border {
    max-width: 1400px;
    width: 100%;
    border: 2px solid #5a4a2d;
    /* Antiqued gold */
    padding: 5px;
    position: relative;
    box-shadow: 0 0 30px rgba(0, 0, 0, 0.8);
    background-color: #0b0b0b;
}

.frame-border::before {
    content: '';
    position: absolute;
    top: -5px;
    left: -5px;
    right: -5px;
    bottom: -5px;
    border: 1px solid #3d321d;
    pointer-events: none;
}

.content-wrapper {
    display: flex;
    flex-direction: column;
    border: 1px solid #2a2a2a;
}

@media (min-width: 1024px) {
    .content-wrapper {
        flex-direction: row;
        height: 700px;
        /* Fixed height for desktop frame */
    }
}

/* Left Panel */
.left-panel {
    flex: 1;
    padding: 40px;
    display: flex;
    flex-direction: column;
    background: linear-gradient(135deg, #111 0%, #0a0a0a 100%);
    color: #c0c0c0;
    position: relative;
    overflow-y: auto;
}

.header-section {
    margin-bottom: 30px;
}

.sub-header {
    color: #7a6b48;
    font-family: 'Cinzel', serif;
    font-size: 12px;
    letter-spacing: 2px;
    text-transform: uppercase;
    margin-bottom: 5px;
}

.main-header {
    font-family: 'Cinzel', serif;
    color: #e3dcd1;
    font-size: 48px;
    margin: 0;
    font-weight: 400;
    letter-spacing: 1px;
}

.separator {
    height: 1px;
    background: linear-gradient(90deg, transparent, #5a4a2d, transparent);
    margin-top: 15px;
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
}

.separator-icon {
    background-color: #0a0a0a;
    padding: 0 10px;
    color: #7a6b48;
    font-size: 14px;
}

/* Story Text */
.story-text-area {
    flex-grow: 1;
    margin-bottom: 30px;
}

.narrative-paragraph {
    font-family: 'Lato', sans-serif;
    font-size: 18px;
    line-height: 2;
    color: #a0a0a0;
    text-align: justify;
}

.drop-zone {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 150px;
    height: 35px;
    margin: 0 8px;
    background-color: rgba(0, 0, 0, 0.3);
    border-bottom: 2px solid #555;
    vertical-align: middle;
    transition: all 0.3s ease;
    padding: 0 10px;
    cursor: default;
}

.drop-zone.filled {
    border-bottom: 2px solid #d4af37;
    background-color: rgba(212, 175, 55, 0.1);
}

.drop-zone.error {
    border-bottom-color: #8b0000;
    animation: shake 0.5s;
}

.placeholder-text {
    font-size: 12px;
    color: #555;
    font-family: 'Cinzel', serif;
    letter-spacing: 1px;
}

.dropped-item {
    font-family: 'Cinzel', serif;
    color: #d4af37;
    font-weight: 700;
    letter-spacing: 1px;
}

/* Ending Text */
.ending-text {
    text-align: center;
    margin-top: 40px;
}

.ending-text .narrative-paragraph {
    font-style: italic;
    color: #e0e0e0;
    border-left: 3px solid #d4af37;
    padding-left: 20px;
}

/* Inventory */
.inventory-section {
    margin-bottom: 20px;
}

.items-grid {
    display: flex;
    gap: 15px;
    flex-wrap: wrap;
}

.draggable-item {
    background-color: #1a1a1a;
    border: 1px solid #333;
    padding: 8px 15px;
    display: flex;
    align-items: center;
    gap: 10px;
    cursor: grab;
    transition: all 0.2s;
    user-select: none;
}

.draggable-item:hover {
    border-color: #7a6b48;
    transform: translateY(-2px);
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.5);
}

.draggable-item.location {
    border-left: 3px solid #64748b;
}

.draggable-item.leader {
    border-left: 3px solid #d4af37;
}

.item-icon {
    font-size: 18px;
}

.item-label {
    font-family: 'Cinzel', serif;
    color: #ccc;
    font-size: 12px;
    text-transform: uppercase;
}

/* Actions Footer */
.actions-footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 20px;
    border-top: 1px solid #222;
}

.action-btn {
    font-family: 'Cinzel', serif;
    cursor: pointer;
    transition: all 0.3s;
    text-transform: uppercase;
    letter-spacing: 1px;
    font-weight: 700;
}

.text-btn {
    background: none;
    border: none;
    color: #666;
    font-size: 12px;
}

.text-btn:hover {
    color: #aaa;
}

.primary-btn {
    background: linear-gradient(to bottom, #2b2b2b, #1a1a1a);
    border: 1px solid #5a4a2d;
    color: #d4af37;
    padding: 10px 25px;
    font-size: 14px;
    position: relative;
    overflow: hidden;
}

.primary-btn:hover {
    background: #333;
    box-shadow: 0 0 15px rgba(212, 175, 55, 0.2);
    color: #fff;
}

/* Right Panel */
.right-panel {
    flex: 1;
    background-color: #000;
    position: relative;
    overflow: hidden;
}

.image-frame {
    width: 100%;
    height: 100%;
    position: relative;
}

.scene-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    opacity: 0.8;
    transition: opacity 1s ease;
    filter: sepia(30%) contrast(110%) brightness(0.8);
}

.texture-overlay {
    position: absolute;
    inset: 0;
    background-image: url('https://www.transparenttextures.com/patterns/aged-paper.png');
    opacity: 0.1;
    pointer-events: none;
}

/* Simple animations for errors */
@keyframes shake {

    0%,
    100% {
        transform: translateX(0);
    }

    25% {
        transform: translateX(-5px);
    }

    75% {
        transform: translateX(5px);
    }
}

/* Map decorations */
.map-decorations {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
}

.map-pin {
    position: absolute;
    width: 15px;
    height: 15px;
    border: 2px solid #fff;
    border-radius: 50%;
    box-shadow: 0 0 10px #d4af37;
    background: radial-gradient(#d4af37, #000);
}

.pin-1 {
    top: 30%;
    left: 40%;
}

.pin-2 {
    top: 50%;
    left: 60%;
}

.pin-3 {
    top: 65%;
    left: 30%;
}

/* Responsive adjustments */
@media (max-width: 1024px) {
    .game-view-container {
        padding: 10px;
    }

    .right-panel {
        height: 300px;
    }
}
</style>