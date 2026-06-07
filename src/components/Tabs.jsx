import { Image, Video, Sparkles, FolderHeart } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { setActiveTab, searchMedia } from "../redux/features/searchSlice";

const Tabs = () => {
    const dispatch = useDispatch();
    const { activeTab, query } = useSelector((state) => state.search);
    const { items: collectionItems } = useSelector((state) => state.collection);

    const tabsList = [
        { id: "photos", label: "Photos", icon: Image, color: "from-blue-500 to-cyan-500" },
        { id: "videos", label: "Videos", icon: Video, color: "from-cyan-500 to-purple-500" },
        { id: "gifs", label: "GIFs", icon: Sparkles, color: "from-purple-500 to-cyan-500" },
        { id: "collections", label: `My Vault`, icon: FolderHeart, color: "from-cyan-500 to-blue-500", count: collectionItems.length },
    ];

    const handleTabChange = (tabId) => {
        if (tabId === activeTab) return;
        dispatch(setActiveTab(tabId));
        
        // If there's an active query and the target tab is a media search, fetch immediately
        if (query && query.trim() !== "" && tabId !== "collections") {
            dispatch(searchMedia({ query, type: tabId }));
        }
    };

    return (
        <div className="w-full flex justify-center py-6 px-4">
            <div className="flex bg-white/85 backdrop-blur-md p-1.5 rounded-2xl border border-blue-100 shadow-md max-w-full overflow-x-auto scrollbar-none gap-1">
                {tabsList.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    
                    return (
                        <button
                            key={tab.id}
                            onClick={() => handleTabChange(tab.id)}
                            className={`flex items-center gap-2 px-4 md:px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 relative cursor-pointer whitespace-nowrap ${
                                isActive
                                    ? `bg-gradient-to-r ${tab.color} text-white shadow-md shadow-blue-500/10`
                                    : "text-slate-500 hover:text-blue-600 hover:bg-blue-50/40"
                            }`}
                        >
                            <Icon size={16} className={`${isActive ? "animate-pulse" : ""}`} />
                            <span>{tab.label}</span>
                            
                            {tab.count !== undefined && tab.count > 0 && (
                                <span className={`ml-1.5 px-2 py-0.5 text-xs rounded-full font-bold ${
                                    isActive ? "bg-white/20 text-white" : "bg-blue-50 text-blue-600 border border-blue-100/50"
                                }`}>
                                    {tab.count}
                                </span>
                            )}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};

export default Tabs;
