import { NormalizedEvent } from '@/types';
import { format } from 'date-fns';
import { Calendar, Swords } from 'lucide-react';
import Link from 'next/link';

interface EventCardProps {
    event: NormalizedEvent;
}

export default function EventCard({ event }: EventCardProps) {
    return (
        <Link href={`/event/${event.id}`} className="h-full block">
            <div className="group relative overflow-hidden bg-zinc-900 border-t-4 border-t-red-600 border-x border-b border-zinc-800 p-6 transition-all hover:bg-zinc-800 cursor-pointer h-full flex flex-col">
                <div className="absolute inset-0 bg-gradient-to-b from-red-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="relative z-10">
                    <div className="flex items-center justify-between mb-6">
                        <span className="inline-flex items-center px-3 py-1 text-xs font-bold bg-red-600/10 text-red-500 border border-red-600/20 uppercase tracking-wider">
                            <Swords className="w-3 h-3 mr-2" />
                            UFC / MMA
                        </span>
                        <span className="flex items-center text-xs text-zinc-400 font-medium uppercase">
                            <Calendar className="w-3 h-3 mr-2 text-zinc-500" />
                            {format(new Date(event.date), 'MMM d, h:mm a')}
                        </span>
                    </div>

                    <div className="text-center mb-4">
                        <h3 className="text-3xl font-anton text-white uppercase tracking-wide leading-tight group-hover:text-red-500 transition-colors">
                            {event.fighters.home}
                        </h3>
                        <div className="text-zinc-500 text-xl my-2 font-sans font-light">
                            vs
                        </div>
                        <h3 className="text-3xl font-anton text-white uppercase tracking-wide leading-tight group-hover:text-red-500 transition-colors">
                            {event.fighters.away}
                        </h3>
                    </div>

                    <div className="mt-auto pt-4 border-t border-zinc-800 flex items-center text-sm text-zinc-400 group-hover:text-white font-bold uppercase tracking-wider transition-colors">
                        View Odds <span className="text-red-600 ml-1">&rarr;</span>
                    </div>
                </div>
            </div>
        </Link>
    );
}
