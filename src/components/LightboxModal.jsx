import { Heart, X, Download, ExternalLink, Image, Video, Sparkles } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { addToCollection, removeFromCollection } from "../redux/features/collectionSlice";

const LightboxModal = ({ item, onClose }) => {
    const dispatch = useDispatch();
    const { items: savedItems } = useSelector((state) => state.collection);

    if (!item) return null;

    const isSaved = savedItems.some((saved) => saved.id === item.id);

    const toggleFavorite = () => {
        if (isSaved) {
            dispatch(removeFromCollection(item.id));
        } else {
            dispatch(addToCollection(item));
        }
    };

    const handleDownload = () => {
        // For video files or images, open in a new tab for download or direct save
        window.open(item.downloadUrl, "_blank", "noopener,noreferrer");
    };

    // Determine type badge
    const getTypeBadge = () => {
        if (item.type === "photos") {
            return { label: "Photo", icon: Image, color: "bg-blue-500/10 text-blue-400 border-blue-500/20" };
        } else if (item.type === "videos") {
            return { label: "Video", icon: Video, color: "bg-purple-500/10 text-purple-400 border-purple-500/20" };
        } else {
            return { label: "GIF", icon: Sparkles, color: "bg-pink-500/10 text-pink-400 border-pink-500/20" };
        }
    };

    const badge = getTypeBadge();
    const BadgeIcon = badge.icon;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 backdrop-blur-md animate-fade-in">
            {/* Modal Box */}
            <div className="relative w-full max-w-5xl border border-blue-100 bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row h-[90vh] md:h-[80vh] animate-scale-up">
                
                {/* Close Button - Desktop */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-30 p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-full border border-slate-200 backdrop-blur-sm transition-all cursor-pointer"
                >
                    <X size={20} />
                </button>

                {/* Left Side: Media Stage */}
                <div className="relative flex-1 bg-black flex items-center justify-center overflow-hidden min-h-[40vh] md:min-h-0">
                    {item.type === "photos" && (
                        <img
                            src={item.mediaUrl}
                            alt={item.title}
                            className="w-full h-full object-contain"
                        />
                    )}
                    {item.type === "gifs" && (
                        <img
                            src={item.mediaUrl}
                            alt={item.title}
                            className="w-full h-full object-contain"
                        />
                    )}
                    {item.type === "videos" && (
                        <video
                            src={item.mediaUrl}
                            controls
                            autoPlay
                            loop
                            playsInline
                            className="w-full h-full object-contain"
                        />
                    )}
                </div>

                {/* Right Side: Metadata & Controls Panel */}
                <div className="w-full md:w-[350px] p-6 md:p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l border-blue-100 bg-white/95 overflow-y-auto">
                    
                    <div className="space-y-6">
                        {/* Media Type Badge */}
                        <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold ${badge.color}`}>
                            <BadgeIcon size={12} />
                            <span>{badge.label}</span>
                        </div>

                        {/* Title */}
                        <h2 className="text-xl md:text-2xl font-bold text-slate-800 leading-tight">
                            {item.title}
                        </h2>

                        {/* Creator Info */}
                        <div className="flex items-center gap-3 p-4 bg-blue-50/40 rounded-2xl border border-blue-100/80">
                            {item.creatorAvatar ? (
                                <img
                                    src={item.creatorAvatar}
                                    alt={item.creatorName}
                                    className="w-10 h-10 rounded-full border border-slate-200 object-cover"
                                />
                            ) : (
                                <div className="w-10 h-10 rounded-full bg-blue-600 border border-blue-500 flex items-center justify-center text-sm font-bold text-white shadow-sm">
                                    {item.creatorName.charAt(0).toUpperCase()}
                                </div>
                            )}
                            <div className="flex-1 min-w-0">
                                <p className="text-xs text-slate-400 font-medium">Curated by</p>
                                <p className="text-sm font-bold text-slate-800 truncate">{item.creatorName}</p>
                            </div>
                            {item.creatorProfile && (
                                <a
                                    href={item.creatorProfile}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 bg-white hover:bg-slate-50 border border-slate-250 rounded-xl text-slate-600 hover:text-blue-600 transition-all"
                                    title="Creator Portfolio"
                                >
                                    <ExternalLink size={16} />
                                </a>
                            )}
                        </div>
                    </div>

                    {/* Actions Panel */}
                    <div className="space-y-3 pt-6 border-t border-blue-100 mt-6 md:mt-0">
                        {/* Save to Vault */}
                        <button
                            onClick={toggleFavorite}
                            className={`w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-semibold text-sm border transition-all cursor-pointer ${
                                isSaved
                                    ? "bg-rose-50 hover:bg-rose-100/85 border-rose-200 text-rose-600"
                                    : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700"
                            }`}
                        >
                            <Heart size={16} className={isSaved ? "fill-rose-500 text-rose-500" : ""} />
                            <span>{isSaved ? "Saved in Vault" : "Save to Vault"}</span>
                        </button>

                        {/* Direct Download/View Original */}
                        <button
                            onClick={handleDownload}
                            className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl font-semibold text-sm bg-blue-600 hover:bg-blue-700 text-white transition-all cursor-pointer shadow-sm shadow-blue-500/10 hover:shadow-md"
                        >
                            <Download size={16} />
                            <span>Download High-Res</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LightboxModal;
