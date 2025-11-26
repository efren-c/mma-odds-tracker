import { NormalizedEvent } from '@/types';
import { CalendarDays, Swords } from 'lucide-react';

interface EventGroupCardProps {
    date: string;
    events: NormalizedEvent[];
    onClick: () => void;
}

export default function EventGroupCard({ date, events, onClick }: EventGroupCardProps) {
    // Format date for display (e.g., "Saturday, Dec 07")
    const dateObj = new Date(date);
    const formattedDate = dateObj.toLocaleDateString('en-US', {
        /* weekday: 'short', */
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });

    const mainEvent = events[0]; // Assuming first event is main event or at least headline

    return (
        <div
            onClick={onClick}
            className="bg-zinc-900 border-l-4 border-l-red-600 border-y border-r border-zinc-800 p-6 cursor-pointer hover:bg-zinc-800 transition-all group h-full flex flex-col relative overflow-hidden"
        >
            <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                <Swords className="w-24 h-24 text-white" />
            </div>

            <div className="relative z-10">
                <div className="flex items-start justify-between mb-6">
                    <div className="flex items-center gap-3 text-red-500">
                        <CalendarDays className="w-5 h-5" />
                        <span className="font-anton text-lg tracking-wide text-white uppercase">{formattedDate}</span>
                    </div>
                    {/* <div className="bg-zinc-800 px-3 py-1 text-xs font-bold text-zinc-400 uppercase tracking-wider border border-zinc-700 group-hover:border-red-600/50 transition-colors whitespace-nowrap">
                        {events.length} Fights
                    </div> */}
                </div>

                <div className="space-y-4">
                    <div className="flex items-start gap-3 text-white">
                        {/* <Swords className="w-5 h-5 text-yellow-500 mt-1 flex-shrink-0" /> */}
                        <div className="text-center flex-1">
                            <div className="font-bold text-xl uppercase tracking-tight leading-tight">
                                {mainEvent.fighters.home}
                            </div>
                            <div className="text-red-600 text-sm my-1">
                                vs
                            </div>
                            <div className="font-bold text-xl uppercase tracking-tight leading-tight">
                                {mainEvent.fighters.away}
                            </div>
                        </div>
                    </div>
                    {events.length > 1 && (
                        <p className="text-sm text-zinc-500 pl-8 font-medium uppercase tracking-wide group-hover:text-zinc-400 transition-colors">
                            + {events.length - 1} more fights
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}
