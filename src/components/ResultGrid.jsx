import ResultCard from "./ResultCard";
import { Sparkles, HeartOff, Search } from "lucide-react";

const ResultGrid = ({ results = [], loading, error, type, query, onOpenLightbox }) => {
    
    // Render skeleton cards for loading state
    const renderSkeletons = () => {
        // Fix: Map complete strings so Tailwind can parse them correctly during compile time
        const skeletonCards = [
            { id: "sk-1", height: "h-64" },
            { id: "sk-2", height: "h-80" },
            { id: "sk-3", height: "h-56" },
            { id: "sk-4", height: "h-72" },
            { id: "sk-5", height: "h-96" },
            { id: "sk-6", height: "h-60" },
            { id: "sk-7", height: "h-80" },
            { id: "sk-8", height: "h-64" }
        ];

        return (
            <div className="w-full max-w-7xl mx-auto px-4 py-6">
                {/* Clear structural multi-column grid wrapper */}
                <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6">
                    {skeletonCards.map((card) => (
                        <div
                            key={card.id}
                            className={`w-full ${card.height} mb-6 rounded-2xl bg-white border border-slate-200/80 p-4 flex flex-col justify-between animate-pulse break-inside-avoid shadow-sm`}
                        >
                            <div className="w-full h-[70%] bg-slate-100 rounded-xl mb-4" />
                            <div className="space-y-2.5">
                                <div className="h-4 bg-slate-100 rounded w-5/6" />
                                <div className="flex justify-between items-center pt-2">
                                    <div className="flex items-center gap-2">
                                        <div className="w-6 h-6 rounded-full bg-slate-100" />
                                        <div className="h-3 bg-slate-100 rounded w-16" />
                                    </div>
                                    <div className="h-6 bg-slate-100 rounded w-10" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    if (loading) return renderSkeletons();

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center text-center p-12 max-w-md mx-auto">
                <div className="p-4 bg-rose-500/10 border border-rose-500/30 text-rose-500 rounded-full mb-4">
                    <HeartOff size={40} />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">Something Went Wrong</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6">{error}</p>
                <button
                    onClick={() => window.location.reload()}
                    className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold transition-all text-sm cursor-pointer shadow-md shadow-blue-500/10"
                >
                    Retry Connection
                </button>
            </div>
        );
    }

    if (!query && type !== "collections") {
        return (
            <div className="flex flex-col items-center justify-center text-center py-20 px-6 max-w-xl mx-auto">
                <div className="p-6 bg-blue-50 border border-blue-100 text-blue-500 rounded-3xl mb-6 shadow-sm">
                    <Sparkles size={48} className="animate-pulse" />
                </div>
                <h2 className="text-3xl font-extrabold text-slate-800 mb-3 tracking-tight">
                    Discover Visual Inspiration
                </h2>
                <p className="text-slate-500 text-base leading-relaxed">
                    Search across millions of high-resolution stock photos, videos, and GIFs curated from Unsplash, Pexels, and Giphy.
                </p>
                <div className="flex flex-wrap justify-center gap-2 mt-8 text-xs font-semibold text-slate-500">
                    <span className="px-3 py-1.5 bg-white rounded-full border border-blue-100 text-blue-600 shadow-sm hover:border-blue-200 transition-colors">Try "aurora"</span>
                    <span className="px-3 py-1.5 bg-white rounded-full border border-blue-100 text-blue-600 shadow-sm hover:border-blue-200 transition-colors">Try "cyberpunk"</span>
                    <span className="px-3 py-1.5 bg-white rounded-full border border-blue-100 text-blue-600 shadow-sm hover:border-blue-200 transition-colors">Try "lofi animation"</span>
                </div>
            </div>
        );
    }

    if (!results || results.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center text-center py-20 px-6 max-w-md mx-auto">
                <div className="p-4 bg-white border border-blue-100 text-slate-400 rounded-full mb-4 shadow-sm">
                    <Search size={32} />
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-2">No results matched</h3>
                <p className="text-slate-500 text-sm leading-relaxed">
                    We couldn't find any media for <span className="text-blue-600 font-semibold">"{query}"</span>. Try adjusting your spelling or using alternative keywords.
                </p>
            </div>
        );
    }

    return (
        <div className="w-full max-w-7xl mx-auto px-4 py-6">
            {/* The multi-column layout wrapper */}
            <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-6">
                {results.map((item) => (
                    <div key={item.id} className="break-inside-avoid mb-6 w-full inline-block">
                        <ResultCard
                            item={item}
                            type={type}
                            onOpenLightbox={onOpenLightbox}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ResultGrid;
