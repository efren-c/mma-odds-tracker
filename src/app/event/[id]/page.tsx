'use client';

import { useEffect, useState } from 'react';
import { getUpcomingEvents } from '@/services/oddsService';
import { NormalizedEvent, BOOKMAKERS_CONFIG } from '@/types';
import { ArrowLeft, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

export default function EventPage({ params }: { params: { id: string } }) {
    const [event, setEvent] = useState<NormalizedEvent | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvent = async () => {
            // In a real app, we'd have a getEventById endpoint. 
            // For now, we fetch all and filter (since API is free tier/limited)
            const events = await getUpcomingEvents();
            const found = events.find(e => e.id === params.id);
            setEvent(found || null);
            setLoading(false);
        };
        fetchEvent();
    }, [params.id]);

    if (loading) return <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">Loading...</div>;
    if (!event) return <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">Event not found</div>;

    // Helper to find best odds
    const getBestOdds = (fighter: 'home' | 'away') => {
        let best = 0;
        Object.values(event.odds).forEach(o => {
            if (o[fighter] > best) best = o[fighter];
        });
        return best;
    };

    const bestHome = getBestOdds('home');
    const bestAway = getBestOdds('away');

    return (
        <div className="min-h-screen bg-black text-white relative overflow-x-hidden">
            {/* Background Images */}
            <div className="fixed inset-0 z-0 pointer-events-none hidden lg:block">
                <div className="absolute left-0 top-0 bottom-0 w-1/3 bg-[url('/images/fighter-left.jpg')] bg-cover bg-center opacity-40 mask-image-gradient-r" />
                <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[url('/images/fighter-right.jpg')] bg-cover bg-center opacity-40 mask-image-gradient-l" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/90" />
            </div>

            <div className="relative z-10 max-w-5xl mx-auto p-6 md:p-12">
                {/* Breadcrumb Navigation */}
                <div className="flex items-center gap-4 mb-8 flex-wrap">
                    <Link
                        href={`/?date=${event.date.split('T')[0]}`}
                        className="inline-flex items-center text-zinc-400 hover:text-red-500 transition-colors font-bold uppercase tracking-wider text-sm"
                    >
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Event
                    </Link>
                    <span className="text-zinc-600">|</span>
                    <Link
                        href="/"
                        className="inline-flex items-center text-zinc-400 hover:text-red-500 transition-colors font-bold uppercase tracking-wider text-sm"
                    >
                        All Events
                    </Link>
                </div>

                <div className="mb-10 text-center">
                    <span className="text-red-500 font-bold tracking-wider text-sm uppercase mb-2 block border border-red-500/20 bg-red-500/10 inline-block px-3 py-1">
                        {format(new Date(event.date), 'MMMM d, yyyy • h:mm a')}
                    </span>
                    <h1 className="text-4xl md:text-5xl font-anton mb-4 uppercase tracking-wide grid grid-cols-[1fr_auto_1fr] gap-4 items-center max-w-4xl mx-auto">
                        <span className="text-white text-center">{event.fighters.home}</span>
                        <span className="text-zinc-600 text-3xl font-sans font-light whitespace-nowrap">vs</span>
                        <span className="text-white text-center">{event.fighters.away}</span>
                    </h1>
                </div>

                <div className="bg-zinc-900 border-t-4 border-t-red-600 border-x border-b border-zinc-800 p-1 overflow-hidden shadow-2xl">
                    <div className="grid grid-cols-12 bg-zinc-950/50 border-b border-zinc-800 text-sm font-bold text-white uppercase tracking-wider py-4 px-6">
                        <div className="col-span-4">Bookmaker</div>
                        <div className="col-span-4 text-center">{event.fighters.home}</div>
                        <div className="col-span-4 text-center">{event.fighters.away}</div>
                    </div>

                    <div className="divide-y divide-zinc-800">
                        {BOOKMAKERS_CONFIG.map((bm) => {
                            const odds = event.odds[bm.id];
                            if (!odds) return null;

                            const isBestHome = odds.home === bestHome;
                            const isBestAway = odds.away === bestAway;

                            return (
                                <div key={bm.id} className="grid grid-cols-12 items-center py-6 px-6 hover:bg-zinc-800/50 transition-colors group">
                                    <a
                                        href={bm.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="col-span-4 flex items-center gap-3 hover:opacity-80 transition-opacity"
                                    >
                                        <div className="relative w-24 h-12 flex items-center justify-center bg-white rounded-sm p-2">
                                            <Image
                                                src={bm.logo}
                                                alt={bm.name}
                                                fill
                                                className="object-fill"
                                            />
                                        </div>
                                    </a>

                                    <div className="col-span-4 flex justify-center">
                                        <div className={cn(
                                            "px-4 py-2 rounded-none font-mono font-bold text-lg transition-all border-l-2 w-24 text-center",
                                            isBestHome
                                                ? "bg-green-900/20 text-green-400 border-green-500 shadow-[0_0_10px_rgba(74,222,128,0.1)]"
                                                : "text-zinc-400 bg-zinc-900 border-zinc-700"
                                        )}>
                                            {odds.home.toFixed(2)}
                                            {isBestHome && <TrendingUp className="w-3 h-3 inline ml-1 -mt-1" />}
                                        </div>
                                    </div>

                                    <div className="col-span-4 flex justify-center">
                                        <div className={cn(
                                            "px-4 py-2 rounded-none font-mono font-bold text-lg transition-all border-l-2 w-24 text-center",
                                            isBestAway
                                                ? "bg-green-900/20 text-green-400 border-green-500 shadow-[0_0_10px_rgba(74,222,128,0.1)]"
                                                : "text-zinc-400 bg-zinc-900 border-zinc-700"
                                        )}>
                                            {odds.away.toFixed(2)}
                                            {isBestAway && <TrendingUp className="w-3 h-3 inline ml-1 -mt-1" />}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </div>
    );
}
