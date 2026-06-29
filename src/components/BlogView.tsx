import React, { useState } from 'react';
import { Search, Calendar, User, Eye, ArrowRight, HelpCircle } from 'lucide-react';
import { Blog } from '../types';

interface BlogViewProps {
  blogs: Blog[];
}

export default function BlogView({ blogs }: BlogViewProps) {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);

  const filteredBlogs = blogs.filter(b => {
    const matchesSearch = b.title.toLowerCase().includes(search.toLowerCase()) ||
                          b.author.toLowerCase().includes(search.toLowerCase()) ||
                          b.content.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || b.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const categories = ['all', 'technology', 'business', 'research', 'success'];
  const recentPosts = [...blogs].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

  return (
    <div className="animate-fade-in bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 transition-colors py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Banner */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-accent-500 uppercase tracking-widest font-display">Academic Insights</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white font-display">
            The ISMT Student & Faculty Blog
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            Latest trends in technology, corporate management, student research breakthroughs, and success updates.
          </p>
        </div>

        {/* Blog layout container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Side */}
          <div className="lg:col-span-8 space-y-8">
            
            {selectedBlog ? (
              // Read Single Blog post view
              <article className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-lg space-y-6 animate-fade-in">
                <button
                  onClick={() => setSelectedBlog(null)}
                  className="text-primary-500 hover:text-accent-500 text-xs font-bold flex items-center gap-1.5"
                >
                  ← Back to Articles list
                </button>

                <div className="space-y-3">
                  <span className="bg-primary-50 dark:bg-slate-800 text-primary-500 dark:text-accent-500 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded w-fit block font-display">
                    {selectedBlog.category}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-display leading-tight">
                    {selectedBlog.title}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-semibold border-y border-slate-50 dark:border-slate-800/40 py-3">
                  <div className="flex items-center gap-1.5">
                    <User className="w-4 h-4" />
                    <span>By {selectedBlog.author}</span>
                  </div>
                  <span>•</span>
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-4 h-4" />
                    <span>{selectedBlog.date}</span>
                  </div>
                </div>

                <div className="aspect-video bg-slate-100 rounded-2xl overflow-hidden shadow">
                  <img
                    src={selectedBlog.imageUrl}
                    alt={selectedBlog.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm sm:text-base whitespace-pre-wrap">
                  {selectedBlog.content}
                </p>
              </article>
            ) : (
              // Blog list view
              <div className="space-y-8">
                {filteredBlogs.length > 0 ? (
                  filteredBlogs.map((post) => (
                    <div
                      key={post.id}
                      className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800/60 overflow-hidden shadow-sm hover:shadow-md flex flex-col sm:flex-row group"
                    >
                      <div className="w-full sm:w-1/3 aspect-video sm:aspect-square bg-slate-100 shrink-0 overflow-hidden relative">
                        <img
                          src={post.imageUrl}
                          alt={post.title}
                          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-6 flex flex-col justify-between flex-1 gap-4 text-xs">
                        <div className="space-y-2">
                          <span className="text-[10px] font-bold text-accent-500 uppercase tracking-widest block font-display">
                            {post.category}
                          </span>
                          <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-snug group-hover:text-primary-500 transition-colors font-display">
                            {post.title}
                          </h3>
                          <p className="text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                            {post.content}
                          </p>
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-slate-400 font-semibold border-t border-slate-50 dark:border-slate-800/40 pt-3">
                          <span className="truncate">By {post.author} • {post.date}</span>
                          <button
                            onClick={() => setSelectedBlog(post)}
                            className="text-primary-500 dark:text-accent-500 font-bold flex items-center gap-1 shrink-0"
                          >
                            Read Full Article
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border">
                    <HelpCircle className="w-12 h-12 text-slate-400 mx-auto mb-3" />
                    <p className="text-sm font-semibold text-slate-500">No blog posts found matching your filter parameters.</p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Sidebar Widgets (Search, Categories, Recent) */}
          <div className="lg:col-span-4 space-y-8">
            
            {/* Search Widget */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 font-display">Search Articles</h4>
              <div className="relative">
                <Search className="absolute left-3 top-3 w-4.5 h-4.5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Keyword search..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-accent-500 dark:text-white"
                />
              </div>
            </div>

            {/* Categories widget */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-3.5">
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 font-display">Filter Categories</h4>
              <div className="flex flex-col gap-2.5">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => {
                      setCategoryFilter(cat);
                      setSelectedBlog(null);
                    }}
                    className={`text-left text-xs font-bold uppercase tracking-wider py-2 px-3 rounded-lg transition-colors ${
                      categoryFilter === cat
                        ? 'bg-primary-50 text-primary-500 dark:bg-slate-800 dark:text-accent-500'
                        : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/40'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Recent Posts widget */}
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 rounded-2xl shadow-sm space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 font-display">Recent Updates</h4>
              <div className="space-y-4">
                {recentPosts.map(post => (
                  <div
                    key={post.id}
                    onClick={() => setSelectedBlog(post)}
                    className="flex gap-3 cursor-pointer group"
                  >
                    <div className="w-12 h-12 rounded-lg bg-slate-100 overflow-hidden shrink-0">
                      <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="space-y-0.5 text-xs flex-1 min-w-0">
                      <h5 className="font-bold text-slate-800 dark:text-white truncate group-hover:text-primary-500 font-display">
                        {post.title}
                      </h5>
                      <p className="text-[10px] text-slate-400">{post.date} • By {post.author}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
