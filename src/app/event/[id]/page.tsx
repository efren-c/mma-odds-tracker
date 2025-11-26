'use client';

import { useEffect, useState } from 'react';
import { getUpcomingEvents } from '@/services/oddsService';
import { NormalizedEvent, BOOKMAKERS_CONFIG } from '@/types';
import { ArrowLeft, TrendingUp, ExternalLink, Award, Clock } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { format, formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';
import { useFavorites } from '@/hooks/useFavorites';
import { OddsSkeleton } from '@/components/LoadingSkeleton';

export default function EventPage({ params }: { params: { id: string } }) {
    const [event, setEvent] = useState<NormalizedEvent | null>(null);
    const [loading, setLoading] = useState(true);
    const { isFavorite, toggleFavorite } = useFavorites();

    useEffect(() => {
        const fetchEvent = async () => {
            const events = await getUpcomingEvents();
            const found = events.find(e => e.id === params.id);
            setEvent(found || null);
            setLoading(false);
        };
        fetchEvent();
    }, [params.id]);

    if (loading) return <div className="min-h-screen bg-black"><OddsSkeleton /></div>;
    if (!event) return <div className="min-h-screen bg-black flex items-center justify-center text-white">Event not found</div>;

    const getBestOdds = (fighter: 'home' | 'away') => {
        let best = -Infinity;
        Object.values(event.odds).forEach(o => {
            if (o[fighter] > best) best = o[fighter];
        });
        return best;
    };

    const bestHome = getBestOdds('home');
    const bestAway = getBestOdds('away');

    const formatOdds = (value: number) => {
        if (value > 0) return `+${value}`;
        return value.toString();
    };

    const getUFCProfileUrl = (fighterName: string) => {
        const urlSlug = fighterName.toLowerCase().replace(/\s+/g, '-');
        return `https://www.ufcespanol.com/athlete/${urlSlug}`;
    };

    return (
        <div className="min-h-screen bg-black text-white relative overflow-x-hidden">
            <div className="fixed inset-0 z-0 pointer-events-none hidden lg:block">
                <div className="absolute left-0 top-0 bottom-0 w-1/3 bg-[url('/images/fighter-left.jpg')] bg-cover bg-center opacity-40 mask-image-gradient-r" />
                <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[url('/images/fighter-right.jpg')] bg-cover bg-center opacity-40 mask-image-gradient-l" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/50 to-black/90" />
            </div>

            <div className="relative z-10 max-w-5xl mx-auto p-4 md:p-12">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4 flex-wrap">
                        <Link
                            href={`/?date=${event.date.split('T')[0]}`}
                            className="inline-flex items-center text-zinc-200 hover:text-red-500 transition-colors font-bold uppercase tracking-wider text-sm bg-zinc-900/50 px-3 py-1.5 rounded-sm border border-zinc-800 hover:border-red-500/50"
                        >
                            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Event
                        </Link>
                        <span className="text-zinc-600">|</span>
                        <Link
                            href="/"
                            className="inline-flex items-center text-zinc-200 hover:text-red-500 transition-colors font-bold uppercase tracking-wider text-sm bg-zinc-900/50 px-3 py-1.5 rounded-sm border border-zinc-800 hover:border-red-500/50"
                        >
                            All Events
                        </Link>
                    </div>

                    <button
                        onClick={() => toggleFavorite(event.id)}
                        className={cn(
                            "group flex items-center gap-2 text-sm font-bold uppercase tracking-wider transition-all px-4 py-2 rounded-full border",
                            isFavorite(event.id)
                                ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/50 hover:bg-yellow-500/20"
                                : "bg-zinc-800 text-zinc-200 border-zinc-700 hover:bg-zinc-700 hover:border-zinc-600"
                        )}
                    >
                        <Award className={cn("w-5 h-5", isFavorite(event.id) ? "fill-yellow-500" : "text-zinc-400 group-hover:text-white")} />
                        <span className="hidden sm:inline">{isFavorite(event.id) ? 'Favorited' : 'Add to Favorites'}</span>
                    </button>
                </div>

                <div className="mb-10 text-center">
                    <span className="text-red-500 font-bold tracking-wider text-sm uppercase mb-2 block border border-red-500/20 bg-red-500/10 inline-block px-3 py-1">
                        {format(new Date(event.date), 'MMMM d, yyyy • h:mm a')}
                    </span>
                    <h1 className="text-3xl md:text-5xl font-anton mb-4 uppercase tracking-wide grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-center max-w-4xl mx-auto">
                        <a
                            href={getUFCProfileUrl(event.fighters.home)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white text-center hover:text-red-500 transition-colors cursor-pointer flex items-center justify-center gap-2 group order-1"
                        >
                            {event.fighters.home}
                            <ExternalLink className="w-5 h-5 opacity-60 group-hover:opacity-100 transition-opacity" />
                        </a>
                        <span className="text-zinc-500 text-2xl md:text-3xl font-sans font-bold whitespace-nowrap order-2">vs</span>
                        <a
                            href={getUFCProfileUrl(event.fighters.away)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-white text-center hover:text-red-500 transition-colors cursor-pointer flex items-center justify-center gap-2 group order-3"
                        >
                            {event.fighters.away}
                            <ExternalLink className="w-5 h-5 opacity-60 group-hover:opacity-100 transition-opacity" />
                        </a>
                    </h1>
                </div>

                <div className="bg-zinc-900 border-t-4 border-t-red-600 border-x border-b border-zinc-800 p-1 overflow-hidden shadow-2xl rounded-b-lg">
                    {/* Desktop Header */}
                    <div className="hidden md:grid grid-cols-12 bg-zinc-950/50 border-b border-zinc-800 text-sm font-bold text-white uppercase tracking-wider py-4 px-6">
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
                                <div key={bm.id} className="flex flex-col md:grid md:grid-cols-12 items-center py-6 px-4 md:px-6 hover:bg-zinc-800/50 transition-colors group gap-4 md:gap-0">
                                    {/* Bookmaker Info */}
                                    <div className="w-full md:col-span-4 flex items-center justify-between md:justify-start gap-3">
                                        <a
                                            href={bm.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-3 hover:opacity-80 transition-opacity"
                                        >
                                            <div className="relative w-24 h-12 flex items-center justify-center bg-white rounded-sm p-2">
                                                <Image
                                                    src={bm.logo}
                                                    alt={bm.name}
                                                    fill
                                                    sizes="96px"
                                                    className="object-fill"
                                                />
                                            </div>
                                            <span className="md:hidden font-bold text-zinc-300 uppercase">{bm.name}</span>
                                        </a>

                                        {odds.last_update && (
                                            <div className="flex items-center gap-1 text-xs text-zinc-500 font-mono md:hidden">
                                                <Clock className="w-3 h-3" />
                                                {formatDistanceToNow(new Date(odds.last_update))} ago
                                            </div>
                                        )}
                                    </div>

                                    {/* Home Fighter Odds */}
                                    <div className="w-full md:col-span-4 flex justify-between md:justify-center items-center">
                                        <span className="md:hidden text-sm font-bold text-zinc-500 uppercase w-1/3">{event.fighters.home}</span>
                                        <div className={cn(
                                            "relative px-4 py-3 rounded-sm font-mono font-bold text-xl transition-all border w-full md:w-28 text-center flex items-center justify-center gap-2",
                                            isBestHome
                                                ? "bg-green-900/20 text-green-400 border-green-500/50 shadow-[0_0_15px_rgba(74,222,128,0.1)]"
                                                : "text-zinc-400 bg-zinc-950 border-zinc-800"
                                        )}>
                                            {formatOdds(odds.home)}
                                            {isBestHome && (
                                                <div className="absolute -top-3 -right-2 bg-green-500 text-black text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider flex items-center gap-1 shadow-lg z-10">
                                                    Best
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Away Fighter Odds */}
                                    <div className="w-full md:col-span-4 flex justify-between md:justify-center items-center">
                                        <span className="md:hidden text-sm font-bold text-zinc-500 uppercase w-1/3">{event.fighters.away}</span>
                                        <div className={cn(
                                            "relative px-4 py-3 rounded-sm font-mono font-bold text-xl transition-all border w-full md:w-28 text-center flex items-center justify-center gap-2",
                                            isBestAway
                                                ? "bg-green-900/20 text-green-400 border-green-500/50 shadow-[0_0_15px_rgba(74,222,128,0.1)]"
                                                : "text-zinc-400 bg-zinc-950 border-zinc-800"
                                        )}>
                                            {formatOdds(odds.away)}
                                            {isBestAway && (
                                                <div className="absolute -top-3 -right-2 bg-green-500 text-black text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider flex items-center gap-1 shadow-lg z-10">
                                                    Best
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Desktop Timestamp */}
                                    {odds.last_update && (
                                        <div className="hidden md:flex col-span-12 justify-end mt-1 text-[10px] text-zinc-600 font-mono items-center gap-1">
                                            <Clock className="w-3 h-3" />
                                            Updated {formatDistanceToNow(new Date(odds.last_update))} ago
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
                <div className="hidden md:flex col-span-12 justify-end mt-1 text-[12px] text-zinc-400 font-mono items-center gap-1">
                    *Odds are subject to change
                </div>
            </div>
        </div>
    );
}
