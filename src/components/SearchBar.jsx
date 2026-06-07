import { Search, X } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setQuery, searchMedia, clearResults } from "../redux/features/searchSlice";

const SearchBar = () => {
    const dispatch = useDispatch();
    const { query, activeTab } = useSelector((state) => state.search);
    const [text, setText] = useState(query);
    const [prevQuery, setPrevQuery] = useState(query);

    // Keep local text in sync with store query (e.g. if cleared from outside)
    if (query !== prevQuery) {
        setText(query);
        setPrevQuery(query);
    }

    const submitHandler = (e) => {
        e.preventDefault();
        const trimmed = text.trim();
        if (trimmed) {
            dispatch(setQuery(trimmed));
            if (activeTab !== "collections") {
                dispatch(searchMedia({ query: trimmed, type: activeTab }));
            }
        }
    };

    const clearHandler = () => {
        setText("");
        dispatch(clearResults());
    };

    return (
        <div className="w-full max-w-2xl mx-auto px-4">
            <form onSubmit={submitHandler} className="relative group">
                <div className="flex items-center w-full bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden shadow-sm transition-all duration-300 focus-within:border-blue-500 focus-within:bg-white focus-within:shadow-blue-500/5">
                    <div className="pl-4 text-slate-400 group-focus-within:text-blue-500 transition-colors duration-200">
                        <Search size={20} />
                    </div>
                    <input
                        type="text"
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder={
                            activeTab === "collections"
                                ? "Search saved items in your collection..."
                                : `Search for ${activeTab}...`
                        }
                        className="w-full bg-transparent py-3.5 px-3 outline-none text-slate-800 placeholder-slate-400 font-medium text-base"
                    />
                    {text && (
                        <button
                            type="button" 
                            onClick={clearHandler}
                            className="p-2 mr-1 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-all duration-200"
                        >
                            <X size={18} />
                        </button>
                    )}
                    <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold px-6 py-3.5 rounded-r-2xl transition-all duration-200 cursor-pointer shadow-sm hover:shadow-md"
                    >
                        Search
                    </button>
                </div>
            </form>
        </div>
    );
};

export default SearchBar;
