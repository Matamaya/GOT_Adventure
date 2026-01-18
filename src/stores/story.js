// src/data/story.js
export const storyData = {
  start: {
    id: 'start',
    // Texto dividido para poder intercalar los huecos visualmente
    textParts: [
      "El invierno ha llegado. Los grandes señores de Poniente se han reunido en",
      "para decidir el futuro. Saben que la única esperanza recae sobre",
      "para liderar la defensa contra los muertos."
    ],
    // Definimos qué tipo de item acepta cada hueco
    gaps: [
      { id: 0, accept: 'location', placeholder: '(Arrastra Ubicación)' },
      { id: 1, accept: 'leader', placeholder: '(Arrastra Líder)' }
    ],
    items: [
      { id: 'winterfell', label: 'Invernalia', type: 'location', icon: '🏰' },
      { id: 'kingslanding', label: 'Desembarco', type: 'location', icon: '👑' },
      { id: 'jon', label: 'Jon Snow', type: 'leader', icon: '🐺' },
      { id: 'dany', label: 'Daenerys', type: 'leader', icon: '🐉' },
      { id: 'cersei', label: 'Cersei', type: 'leader', icon: '🦁' } 
    ],
    outcomes: {
      cersei: 'night_king_ending', // La clave es el ID del líder
      jon: 'stark_ending',
      dany: 'targaryen_ending'
    }
  },
  
  // FINAL MALO (Cersei)
  night_king_ending: {
    id: 'night_king_ending',
    title: 'La Larga Noche',
    textParts: ["Cersei traicionó a los vivos. Nadie acudió al norte. El Rey de la Noche ahora se sienta en el Trono de Hierro para siempre."],
    gaps: [], // Sin huecos
    items: [], // Sin items
    image: '/images/night_king_win.jpg', // Asegúrate de tener esta imagen
    isEnding: true
  },
  
  // Otros finales...
  stark_ending: {
    id: 'stark_ending',
    title: 'El Lobo Blanco',
    textParts: ["El Norte recuerda. Jon Snow unió a los reinos y rechazó la oscuridad."],
    gaps: [],
    items: [],
    image: '/images/jon_win.jpg',
    isEnding: true
  },
  targaryen_ending: {
    id: 'targaryen_ending',
    title: 'Fuego y Sangre',
    textParts: ["Con fuego y sangre, Daenerys fundió a los caminantes blancos."],
    gaps: [],
    items: [],
    image: '/images/dany_win.jpg',
    isEnding: true
  }
};