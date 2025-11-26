import axios from 'axios';
import { MMAEvent, NormalizedEvent, BOOKMAKERS_CONFIG } from '@/types';

const API_KEY = process.env.NEXT_PUBLIC_ODDS_API_KEY;
const BASE_URL = process.env.NEXT_PUBLIC_ODDS_API_HOST;

export const getUpcomingEvents = async (): Promise<NormalizedEvent[]> => {
    try {
        // Fetch real data for MMA
        const response = await axios.get(`${BASE_URL}/mma_mixed_martial_arts/odds`, {
            params: {
                apiKey: API_KEY,
                regions: 'us', // Restrict to US as requested
                markets: 'h2h',
                oddsFormat: 'american',
            },
        });

        const events: MMAEvent[] = response.data;

        return events.map((event) => normalizeEvent(event));
    } catch (error) {
        console.error('Error fetching odds:', error);
        return [];
    }
};

const normalizeEvent = (event: MMAEvent): NormalizedEvent => {
    const oddsMap: NormalizedEvent['odds'] = {};

    // 1. Process Real Bookmakers (if found in API)
    event.bookmakers.forEach((bm) => {
        const market = bm.markets.find((m) => m.key === 'h2h');
        if (market) {
            const home = market.outcomes.find((o) => o.name === event.home_team)?.price || 0;
            const away = market.outcomes.find((o) => o.name === event.away_team)?.price || 0;

            // Map API bookmaker keys to our internal IDs if possible
            // The Odds API keys: 'bet365', 'unibet', etc.
            if (bm.key === 'bet365') oddsMap['bet365'] = { home, away, last_update: bm.last_update };
            // Add others if they match or map them
        }
    });

    // 2. Inject Mock Data for Mexican Bookmakers (since API doesn't have them)
    // We simulate slight variations from the "real" odds or just random realistic MMA odds
    // American odds are integers, e.g., -150, +130.
    const baseHome = oddsMap['bet365']?.home || (Math.random() > 0.5 ? Math.floor(Math.random() * 400) + 100 : -Math.floor(Math.random() * 400) - 100);
    const baseAway = oddsMap['bet365']?.away || (baseHome > 0 ? -baseHome - 20 : -baseHome + 20); // Simple correlation

    BOOKMAKERS_CONFIG.forEach((bm) => {
        if (!oddsMap[bm.id]) {
            // Create fake variance for demo purposes (American odds are integers)
            const variance = Math.floor(Math.random() * 20) - 10; // +/- 10
            oddsMap[bm.id] = {
                home: Math.round(baseHome + variance),
                away: Math.round(baseAway - variance),
                last_update: new Date().toISOString(),
            };
        }
    });

    return {
        id: event.id,
        name: `${event.home_team} vs ${event.away_team}`,
        date: event.commence_time,
        fighters: {
            home: event.home_team,
            away: event.away_team,
        },
        odds: oddsMap,
    };
};
