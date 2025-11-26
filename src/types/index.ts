export interface Bookmaker {
  key: string;
  title: string;
  last_update: string;
  markets: Market[];
}

export interface Market {
  key: string;
  last_update: string;
  outcomes: Outcome[];
}

export interface Outcome {
  name: string;
  price: number;
}

export interface MMAEvent {
  id: string;
  sport_key: string;
  sport_title: string;
  commence_time: string;
  home_team: string;
  away_team: string;
  bookmakers: Bookmaker[];
}

// Internal normalized model for UI
export interface NormalizedEvent {
  id: string;
  name: string; // e.g. "UFC 300: Pereira vs Hill"
  date: string;
  fighters: {
    home: string;
    away: string;
  };
  odds: {
    [bookmakerId: string]: {
      home: number;
      away: number;
      last_update?: string;
    };
  };
}

export const BOOKMAKERS_CONFIG = [
  { id: 'bet365', name: 'Bet365', url: 'https://www.bet365.mx/', logo: '/logos/bet365.png' },
  { id: 'caliente', name: 'Caliente', url: 'https://sports.caliente.mx/es_MX/UFC', logo: '/logos/caliente.png' },
  { id: 'codere', name: 'Codere', url: 'https://apuestas.codere.mx/es_MX/s/MMAF/Artes-Marciales-%28UFC%2FMMA%29', logo: '/logos/codere.png' },
  { id: 'playdoit', name: 'Playdoit', url: 'https://www.playdoit.mx/#page=sport&sportId=84', logo: '/logos/playdoit.png' },
  { id: 'betboom', name: 'Betboom', url: 'https://betboom.mx/sport/martial-arts/', logo: '/logos/betboom.png' },
];
