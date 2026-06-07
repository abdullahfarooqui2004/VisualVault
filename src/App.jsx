import { useState } from "react";
import { useSelector } from "react-redux";
import Navbar from "./components/Navbar";
import Tabs from "./components/Tabs";
import ResultGrid from "./components/ResultGrid";
import CollectionPage from "./pages/CollectionPage";
import LightboxModal from "./components/LightboxModal";
import { Sparkles } from "lucide-react";

const App = () => {
    const { activeTab, results, loading, error, query } = useSelector((state) => state.search);
    const [lightboxItem, setLightboxItem] = useState(null);

    return (
        <div className="min-h-screen flex flex-col justify-between selection:bg-[#0077b6] selection:text-white">
            <div className="w-full flex-grow flex flex-col">
                <Navbar />

                {/* Media Type & Collection Switcher Tabs */}
                <Tabs />

                {/* Main Content Area */}
                <main className="flex-grow pb-16">
                    {activeTab === "collections" ? (
                        <CollectionPage onOpenLightbox={setLightboxItem} />
                    ) : (
                        <ResultGrid
                            results={results}
                            loading={loading}
                            error={error}
                            type={activeTab}
                            query={query}
                            onOpenLightbox={setLightboxItem}
                        />
                    )}
                </main>
            </div>

            {/* Premium Split Stage Lightbox Modal */}
            {lightboxItem && (
                <LightboxModal
                    item={lightboxItem}
                    onClose={() => setLightboxItem(null)}
                />
            )}

            {/* Footer */}
            <footer className="w-full py-8 border-t border-blue-100 bg-blue-50/40 backdrop-blur-md text-center text-slate-400 text-xs font-semibold space-y-2 select-none">
                <div className="flex items-center justify-center gap-1">
                    <Sparkles size={12} className="text-blue-500" />
                    <span>Powered by Unsplash, Pexels, and Giphy APIs</span>
                </div>
                <div>
                    &copy; {new Date().getFullYear()} VisualVault, Abdullah Farooqui</div>
            </footer>
        </div>
    );
};

export default App;
