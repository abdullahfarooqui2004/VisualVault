import { GalleryThumbnails } from "lucide-react";
import SearchBar from "./SearchBar";

export default function Navbar() {
    return (
        <header className="w-full bg-white/90 border-b border-blue-100 backdrop-blur-xl sticky top-0 z-45 py-4 px-6 md:px-8 flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-3 select-none">
                <div className="bg-blue-600 p-2 rounded-xl flex items-center justify-center text-white shadow-md shadow-blue-500/20">
                    <GalleryThumbnails size={20} className="animate-pulse" />
                </div>
                <h1 className="text-xl md:text-2xl font-black bg-linear-to-r from-blue-700 via-blue-600 to-cyan-500 bg-clip-text text-transparent tracking-tight">
                    VisualVault
                </h1>
            </div>
            <div className="flex-grow max-w-2xl w-full">
                <SearchBar />
            </div>
        </header>
    );
}
