import React, { useState } from 'react';
import { Calendar, MapPin, Tag, Search, Clock, HelpCircle } from 'lucide-react';
import { Event } from '../types';

interface EventsViewProps {
  events: Event[];
}

export default function EventsView({ events }: EventsViewProps) {
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'upcoming' | 'past'>('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const filteredEvents = events.filter(evt => {
    const matchesSearch = evt.title.toLowerCase().includes(search.toLowerCase()) ||
                          evt.description.toLowerCase().includes(search.toLowerCase()) ||
                          evt.venue.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter === 'all' || evt.type === typeFilter;
    const matchesCategory = categoryFilter === 'all' || evt.category === categoryFilter;

    return matchesSearch && matchesType && matchesCategory;
  });

  const categories = ['all', 'seminar', 'hackathon', 'graduation', 'sports'];

  return (
    <div className="animate-fade-in bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-accent-500 uppercase tracking-widest font-display">Campus Buzz</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white font-display">
            Our Campus Events, Summits & Hackathons
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            Stay tuned to the heartbeat of ISMT. Join specialized workshops, competitive coding, and celebrate academic graduation class milestones.
          </p>
        </div>

        {/* Filters and search bar */}
        <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full md:max-w-md">
              <Search className="absolute left-3 top-3.5 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search events by title, venue, info..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-accent-500 dark:text-white"
              />
            </div>

            {/* Type Filter (Upcoming vs Past Tabs) */}
            <div className="flex bg-slate-100 dark:bg-slate-800 p-1 rounded-xl self-stretch md:self-auto shrink-0 justify-around">
              <button
                onClick={() => setTypeFilter('all')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                  typeFilter === 'all' ? 'bg-white dark:bg-slate-900 text-primary-500 shadow-sm' : 'text-slate-500'
                }`}
              >
                All Events
              </button>
              <button
                onClick={() => setTypeFilter('upcoming')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                  typeFilter === 'upcoming' ? 'bg-white dark:bg-slate-900 text-primary-500 shadow-sm' : 'text-slate-500'
                }`}
              >
                Upcoming
              </button>
              <button
                onClick={() => setTypeFilter('past')}
                className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                  typeFilter === 'past' ? 'bg-white dark:bg-slate-900 text-primary-500 shadow-sm' : 'text-slate-500'
                }`}
              >
                Past Events
              </button>
            </div>
          </div>

          {/* Categories select options list */}
          <div className="flex gap-2 overflow-x-auto pb-1 pt-2 border-t border-slate-50 dark:border-slate-800/40">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${
                  categoryFilter === cat
                    ? 'bg-primary-500 text-white'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100'
                }`}
              >
                {cat === 'all' ? 'All Categories' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Main Grid List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.length > 0 ? (
            filteredEvents.map((evt) => (
              <div 
                key={evt.id} 
                className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800/60 overflow-hidden shadow-sm hover:shadow-md hover:-translate-y-1 transition-all flex flex-col group"
              >
                {/* Visual Cover */}
                <div className="h-48 bg-slate-100 relative overflow-hidden shrink-0">
                  <img 
                    src={evt.imageUrl} 
                    alt={evt.title} 
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 bg-accent-500 text-white text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md shadow-sm">
                    {evt.category}
                  </span>
                  {evt.type === 'upcoming' && (
                    <span className="absolute top-4 right-4 bg-emerald-500 text-white text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full animate-pulse">
                      Registration Open
                    </span>
                  )}
                </div>

                {/* Event text metrics */}
                <div className="p-6 flex flex-col flex-1 gap-3.5 text-xs sm:text-sm">
                  <div className="flex items-center gap-3 text-slate-400 font-semibold">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{evt.date}</span>
                    </div>
                  </div>

                  <div className="space-y-1.5 flex-1">
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white font-display leading-snug">
                      {evt.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-4">
                      {evt.description}
                    </p>
                  </div>

                  {/* Footer venue markers */}
                  <div className="pt-3 border-t border-slate-50 dark:border-slate-800/40 flex items-center text-slate-400 gap-1.5 font-semibold">
                    <MapPin className="w-4.5 h-4.5 text-accent-500 shrink-0" />
                    <span className="truncate">{evt.venue}</span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16 col-span-3">
              <HelpCircle className="w-12 h-12 text-slate-400 mx-auto mb-3" />
              <p className="text-sm font-semibold text-slate-500">No events found matching your search filters.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
