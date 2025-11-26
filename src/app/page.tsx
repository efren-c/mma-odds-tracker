'use client';

import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { getUpcomingEvents } from '@/services/oddsService';
import { NormalizedEvent } from '@/types';
import EventCard from '@/components/EventCard';
import EventGroupCard from '@/components/EventGroupCard';
import { useFavorites } from '@/hooks/useFavorites';
import { Loader2, Award } from 'lucide-react';

export default function Home() {
    const [events, setEvents] = useState<NormalizedEvent[]>([]);
    const [loading, setLoading] = useState(true);
    const searchParams = useSearchParams();
    const router = useRouter();
    const selectedDate = searchParams.get('date');
    const { favorites } = useFavorites();

    useEffect(() => {
        const fetchEvents = async () => {
            const data = await getUpcomingEvents();
            // Sort by date
            data.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
            setEvents(data);
            setLoading(false);
        };
        fetchEvents();
    }, []);

    // Group events by date
    const groupedEvents = events.reduce((acc, event) => {
        const dateKey = event.date.split('T')[0]; // YYYY-MM-DD
        if (!acc[dateKey]) {
            acc[dateKey] = [];
        }
        acc[dateKey].push(event);
        return acc;
    }, {} as Record<string, NormalizedEvent[]>);

    const handleDateClick = (date: string) => {
        router.push(`/?date=${date}`);
    };

    const handleBack = () => {
        router.push('/');
    };

    const favoriteEvents = events.filter(e => favorites.includes(e.id));

    return (
        <main className="min-h-screen bg-black text-white relative overflow-x-hidden">
            {/* Background Images */}
            <div className="fixed inset-0 z-0 pointer-events-none hidden lg:block">
                <div className="absolute left-0 top-0 bottom-0 w-1/3 bg-[url('/images/fighter-left.jpg')] bg-cover bg-center opacity-40 mask-image-gradient-r" />
                <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[url('/images/fighter-right.jpg')] bg-cover bg-center opacity-40 mask-image-gradient-l" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/80" />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto p-8">
                <header className="mb-16 text-center">
                    <h1 onClick={handleBack} className="text-7xl md:text-9xl font-anton mb-4 text-transparent bg-clip-text bg-gradient-to-b from-white to-slate-400 uppercase tracking-wider drop-shadow-2xl cursor-pointer">
                        FIGHT ODDS MX
                    </h1>
                    <p className="text-slate-300 text-xl max-w-2xl mx-auto font-light tracking-wide">
                        COMPARE REAL-TIME ODDS FROM MEXICO&apos;S TOP BOOKMAKERS
                    </p>
                    <div className="h-1 w-32 bg-red-600 mx-auto mt-8" />
                </header>

                {loading ? (
                    <div className="flex justify-center items-center h-64">
                        <Loader2 className="w-12 h-12 animate-spin text-red-600" />
                    </div>
                ) : (
                    <>
                        {!selectedDate && favoriteEvents.length > 0 && (
                            <div className="mb-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
                                <h2 className="text-2xl font-anton mb-6 text-yellow-500 uppercase flex items-center gap-2 tracking-wider">
                                    <Award className="w-6 h-6 fill-yellow-500" />
                                    My Favorites
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {favoriteEvents.map((event) => (
                                        <EventCard key={event.id} event={event} />
                                    ))}
                                </div>
                                <div className="h-px w-full bg-gradient-to-r from-transparent via-zinc-800 to-transparent mt-16" />
                            </div>
                        )}

                        {selectedDate ? (
                            <div>
                                <button
                                    onClick={handleBack}
                                    className="mb-8 flex items-center gap-2 text-red-500 hover:text-red-400 transition-colors font-bold uppercase tracking-wider"
                                >
                                    ← Back to Events
                                </button>
                                <h2 className="text-4xl font-anton mb-8 text-white uppercase">
                                    {new Date(selectedDate).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {groupedEvents[selectedDate]?.map((event) => (
                                        <EventCard key={event.id} event={event} />
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {Object.entries(groupedEvents).map(([date, groupEvents]) => (
                                    <EventGroupCard
                                        key={date}
                                        date={date}
                                        events={groupEvents}
                                        onClick={() => handleDateClick(date)}
                                    />
                                ))}
                            </div>
                        )}
                    </>
                )}
            </div>
        </main>
    );
}
