export interface Monument {
  id: string;
  title: string;
  subtitle: string;
  category: 'command' | 'fire' | 'battle' | 'broadcast' | 'retreat';
  categoryLabel: string;
  historicalAddress: string;
  currentAddress: string;
  mapCoords: {
    x: number; // Percentage on SVG map (0-100)
    y: number; // Percentage on SVG map (0-100)
    lat: number;
    lng: number;
  };
  highlightDate: string;
  significance: string;
  quote?: {
    text: string;
    author: string;
  };
  image: string;
  imageCaption: string;
  secondaryImage?: string;
  secondaryImageCaption?: string;
  archiveImage?: string;
  archiveCaption?: string;
  storyNarrative: string[];
  historicalRelics: string[];
  bvhttdlNote: string;
}

export interface TimelineMilestone {
  time: string;
  date: string;
  title: string;
  location: string;
  monumentId: string;
  summary: string;
  tag: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  monumentId: string;
}
