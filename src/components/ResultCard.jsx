import { Heart, ExternalLink, Play, Eye } from "lucide-react";
import { useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addToCollection, removeFromCollection } from "../redux/features/collectionSlice";

const ResultCard = ({ item, type, onOpenLightbox }) => {
    const dispatch = useDispatch();
    const { items: savedItems } = useSelector((state) => state.collection);
    const [isHovered, setIsHovered] = useState(false);
    const videoRef = useRef(null);

    // Normalize item data based on type
    const getNormalizedItem = () => {
        // If the item is already normalized (e.g. from collections list)
        if (item._isNormalized) return item;

        if (type === "photos") {
            return {
                id: item.id,
                type: "photos",
                title: item.alt_description || item.description || "Unsplash Photo",
                thumbnailUrl: item.urls?.small || item.urls?.regular,
                mediaUrl: item.urls?.regular,
                downloadUrl: item.urls?.full || item.urls?.regular,
                creatorName: item.user?.name || "Unknown Creator",
                creatorAvatar: item.user?.profile_image?.medium || item.user?.profile_image?.small,
                creatorProfile: item.user?.links?.html,
                _isNormalized: true,
            };
        } else if (type === "videos") {
            const hdVideo = item.video_files?.find((v) => v.quality === "hd") || item.video_files?.[0];
            return {
                id: item.id.toString(),
                type: "videos",
                title: `Video by ${item.user?.name || "Pexels Creator"}`,
                thumbnailUrl: item.image,
                mediaUrl: hdVideo?.link,
                downloadUrl: hdVideo?.link,
                creatorName: item.user?.name || "Pexels Creator",
                creatorAvatar: null,
                creatorProfile: item.user?.url,
                duration: item.duration,
                _isNormalized: true,
            };
        } else if (type === "gifs") {
            return {
                id: item.id,
                type: "gifs",
                title: item.title || "Giphy GIF",
                thumbnailUrl: item.images?.fixed_height?.url || item.images?.original?.url,
                mediaUrl: item.images?.original?.url,
                downloadUrl: item.images?.original?.url,
                creatorName: item.username || item.user?.display_name || "Giphy Creator",
                creatorAvatar: item.user?.avatar_url,
                creatorProfile: item.user?.profile_url || `https://giphy.com/${item.username}`,
                _isNormalized: true,
            };
        }
        return item;
    };

    const norm = getNormalizedItem();
    const isSaved = savedItems.some((saved) => saved.id === norm.id);

    const toggleFavorite = (e) => {
        e.stopPropagation();
        if (isSaved) {
            dispatch(removeFromCollection(norm.id));
        } else {
            dispatch(addToCollection(norm));
        }
    };

    const handleMouseEnter = () => {
        setIsHovered(true);
        if (norm.type === "videos" && videoRef.current) {
            videoRef.current.play().catch((err) => {
                // Autoplay blocked or interrupted
                console.log("Hover video play block:", err.message);
            });
        }
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        if (norm.type === "videos" && videoRef.current) {
            videoRef.current.pause();
            videoRef.current.currentTime = 0;
        }
    };

    const formatDuration = (sec) => {
        if (!sec) return "0:00";
        const minutes = Math.floor(sec / 60);
        const seconds = Math.floor(sec % 60);
        return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
    };

    return (
        <div
            className="relative overflow-hidden rounded-2xl bg-white border border-slate-200/80 shadow-sm group cursor-pointer aspect-auto break-inside-avoid mb-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-blue-500/10 hover:shadow-lg hover:border-blue-200"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={() => onOpenLightbox(norm)}
        >
            {/* Media Rendering */}
            <div className="relative w-full overflow-hidden bg-slate-100">
                {norm.type === "videos" ? (
                    <div className="relative w-full aspect-video min-h-[200px]">
                        <img
                            src={norm.thumbnailUrl}
                            alt={norm.title}
                            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
                                isHovered ? "opacity-0" : "opacity-100"
                            }`}
                            loading="lazy"
                        />
                        <video
                            ref={videoRef}
                            src={norm.mediaUrl}
                            muted
                            loop
                            playsInline
                            className={`w-full h-full object-cover transition-opacity duration-300 ${
                                isHovered ? "opacity-100" : "opacity-0"
                            }`}
                        />
                        {/* Duration Badge */}
                        <div className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-md text-white px-2 py-0.5 rounded text-xs font-semibold flex items-center gap-1 z-10">
                            <Play size={10} className="fill-white" />
                            {formatDuration(norm.duration)}
                        </div>
                    </div>
                ) : (
                    <img
                        src={norm.thumbnailUrl}
                        alt={norm.title}
                        className="w-full h-auto max-h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                    />
                )}
            </div>

            {/* Hover Glass Overlay */}
            <div className={`absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex flex-col justify-between p-4 transition-all duration-300 z-10 ${
                isHovered ? "opacity-100" : "opacity-0 pointer-events-none"
            }`}>
                {/* Top Actions */}
                <div className="flex justify-end gap-2">
                    <button
                        onClick={toggleFavorite}
                        className={`p-2.5 rounded-xl backdrop-blur-md border transition-all duration-200 cursor-pointer ${
                            isSaved
                                ? "bg-rose-500 border-rose-400 text-white shadow-lg shadow-rose-500/25 scale-105"
                                : "bg-slate-900/80 border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800"
                        }`}
                        title={isSaved ? "Remove from Vault" : "Save to Vault"}
                    >
                        <Heart size={18} className={isSaved ? "fill-white animate-heart-pop" : ""} />
                    </button>
                </div>

                {/* Bottom Creator & Title info */}
                <div className="space-y-3">
                    <p className="text-slate-100 font-medium text-sm line-clamp-2 leading-relaxed">
                        {norm.title}
                    </p>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-800/60">
                        <div className="flex items-center gap-2">
                            {norm.creatorAvatar ? (
                                <img
                                    src={norm.creatorAvatar}
                                    alt={norm.creatorName}
                                    className="w-7 h-7 rounded-full border border-slate-700 object-cover"
                                />
                            ) : (
                                <div className="w-7 h-7 rounded-full bg-blue-600 border border-blue-500 flex items-center justify-center text-[10px] font-bold text-white shadow-sm">
                                    {norm.creatorName.charAt(0).toUpperCase()}
                                </div>
                            )}
                            <span className="text-slate-300 text-xs font-semibold max-w-[120px] truncate">
                                {norm.creatorName}
                            </span>
                        </div>

                        <div className="flex gap-1.5">
                            {norm.creatorProfile && (
                                <a
                                    href={norm.creatorProfile}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                    className="p-1.5 rounded-lg bg-slate-900/60 hover:bg-slate-800 border border-slate-700/50 text-slate-400 hover:text-indigo-400 transition-colors"
                                    title="View Portfolio"
                                >
                                    <ExternalLink size={14} />
                                </a>
                            )}
                            <button
                                onClick={() => onOpenLightbox(norm)}
                                className="p-1.5 rounded-lg bg-indigo-600/80 hover:bg-indigo-600 border border-indigo-500/50 text-white transition-colors"
                                title="Expand Details"
                            >
                                <Eye size={14} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Static Card Footer for Mobile/Unhovered screens */}
            <div className="p-4 bg-white/95 border-t border-slate-100 md:hidden flex justify-between items-center gap-2">
                <span className="text-slate-700 text-xs font-semibold truncate max-w-[150px]">
                    {norm.title}
                </span>
                <button
                    onClick={toggleFavorite}
                    className={`p-1.5 rounded-lg border transition-all ${
                        isSaved ? "bg-rose-50 border-rose-200 text-rose-500" : "bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-600"
                    }`}
                >
                    <Heart size={14} className={isSaved ? "fill-rose-500" : ""} />
                </button>
            </div>
        </div>
    );
};

export default ResultCard;
