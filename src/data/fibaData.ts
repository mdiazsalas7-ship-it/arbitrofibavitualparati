export const APP_NAME = "Árbitro Virtual FIBA";

// 1. DEFINICIÓN DE TIPOS
export interface Article {
  id: string;
  title: string;
  content: string;
  keywords: string[];
}

export interface RuleChapter {
  id: string;
  title: string;
  book: 'REGLAMENTO' | 'OBRI' | 'MANUAL';
  articles: Article[];
}

// ==========================================
// LIBRO 1: REGLAMENTO
// ==========================================
export const FIBA_RULES: RuleChapter[] = [
  {
    id: 'reg-rule-1',
    title: 'REGLA 1: EL JUEGO',
    book: 'REGLAMENTO',
    articles: [
      {
        id: 'art-1',
        title: 'Art. 1: Definiciones',
        keywords: ['juego', 'canasta'],
        content: `1.1 El juego del baloncesto lo juegan 2 equipos de 5 jugadores cada uno. El objetivo es encestar en la canasta del adversario e impedir que el otro equipo enceste.`
      }
    ]
  },
  {
    id: 'reg-rule-2',
    title: 'REGLA 2: PISTA',
    book: 'REGLAMENTO',
    articles: [
      {
        id: 'art-2',
        title: 'Art. 2: Pista',
        keywords: ['terreno', 'dimensiones'],
        content: `El terreno de juego será una superficie plana y dura, libre de obstáculos.`
      }
    ]
  }
];

// ==========================================
// LIBRO 2: OBRI (INTERPRETACIONES)
// ==========================================
export const FIBA_OBRI: RuleChapter[] = [
  {
    id: 'obri-chap-1',
    title: 'OBRI: JUEGO',
    book: 'OBRI',
    articles: [
      {
        id: 'obri-art-1',
        title: 'OBRI 1: Interpretaciones',
        keywords: ['interpretacion'],
        content: `Aquí irán los casos prácticos y resoluciones oficiales.`
      }
    ]
  }
];

// ==========================================
// LIBRO 3: MANUAL DEL ÁRBITRO
// ==========================================
export const FIBA_MANUAL: RuleChapter[] = [
  {
    id: 'man-chap-1',
    title: 'MANUAL: MECÁNICA',
    book: 'MANUAL',
    articles: [
      {
        id: 'man-1',
        title: 'Mecánica 3PO',
        keywords: ['mecanica'],
        content: `Posicionamiento y rotaciones del equipo arbitral.`
      }
    ]
  }
];

// ==========================================
// EXPORTACIÓN MAESTRA (CRÍTICA)
// ==========================================
export const FIBA_RULEBOOK: RuleChapter[] = [
  ...FIBA_RULES,
  ...FIBA_OBRI,
  ...FIBA_MANUAL
];

// ==========================================
// SEÑALES
// ==========================================
export const FIBA_SIGNALS = [
  {
    id: "sig_stop_clock",
    nombre: "Detener el reloj",
    categoria: "reloj",
    descripcion: "Palma abierta. Brazo derecho arriba.",
    imagen_url: "https://i.postimg.cc/65PJ7MBf/671c582c-b119-431c-a9da-b2604a9817a5.png"
  }
];