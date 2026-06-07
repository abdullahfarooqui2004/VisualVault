import { useState } from "react";
import { useSelector } from "react-redux";
import ResultGrid from "../components/ResultGrid";
import { FolderHeart, Image, Video, Sparkles, Folder } from "lucide-react";

const CollectionPage = ({ onOpenLightbox }) => {
    const { items: savedItems } = useSelector((state) => state.collection);
    const { query } = useSelector((state) => state.search);

    // All - Photos, Videos, Gifs
    const [subFilter, setSubFilter] = useState("all");

    // 1. Filter items by query (text search in collection)
    const queryFiltered = savedItems.filter((item) => {
        if (!query) return true;
        const searchStr = query.toLowerCase();
        return (
            item.title?.toLowerCase().includes(searchStr) ||
            item.creatorName?.toLowerCase().includes(searchStr)
        );
    });

    // 2. Filter items by selected sub-type
    const displayedItems = queryFiltered.filter((item) => {
        if (subFilter === "all") return true;
        return item.type === subFilter;
    });

    // Count statistics
    const counts = {
        all: queryFiltered.length,
        photos: queryFiltered.filter((item) => item.type === "photos").length,
        videos: queryFiltered.filter((item) => item.type === "videos").length,
        gifs: queryFiltered.filter((item) => item.type === "gifs").length,
    };

    const filterOptions = [
        { id: "all", label: "All items", icon: Folder },
        { id: "photos", label: "Photos", icon: Image },
        { id: "videos", label: "Videos", icon: Video },
        { id: "gifs", label: "GIFs", icon: Sparkles },
    ];

    if (savedItems.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center text-center py-20 px-6 max-w-xl mx-auto">
                <div className="p-6 bg-blue-50 border border-blue-100 text-blue-500 rounded-3xl mb-6 shadow-sm animate-pulse-slow">
                    <FolderHeart size={48} />
                </div>
                <h2 className="text-3xl font-extrabold text-slate-800 mb-3 tracking-tight">
                    Your Vault is Empty
                </h2>
                <p className="text-slate-500 text-base leading-relaxed">
                    Save your favorite photos, videos, and GIFs by tapping the heart icon on any card.
                    <br />
                    <span className="font-bold text-blue-600">
                        Your vault is stored safely in your browser.
                    </span>
                </p>
            </div>
        );
    }

    return (
        <div className="w-full space-y-6">
            <div className="flex justify-center flex-wrap gap-2 px-4 max-w-xl mx-auto">
                {filterOptions.map((opt) => {
                    const Icon = opt.icon;
                    const isSelected = subFilter === opt.id;
                    const count = counts[opt.id];
                    
                    return (
                        <button
                            key={opt.id}
                            onClick={() => setSubFilter(opt.id)}
                            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                                isSelected
                                    ? "bg-blue-50 border-blue-200 text-blue-600 shadow-sm"
                                    : "bg-white border-slate-200 text-slate-500 hover:text-blue-600 hover:bg-slate-50"
                            }`}
                        >
                            <Icon size={12} />
                            <span>{opt.label}</span>
                            <span className={`px-1.5 py-0.5 text-[10px] rounded-md ${
                                isSelected ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-400"
                            }`}>
                                {count}
                            </span>
                        </button>
                    );
                })}
            </div>

            {/* Display list using ResultGrid */}
            <ResultGrid
                results={displayedItems}
                loading={false}
                error={null}
                type="collections"
                query={query}
                onOpenLightbox={onOpenLightbox}
            />
        </div>
    );
};

export default CollectionPage;
