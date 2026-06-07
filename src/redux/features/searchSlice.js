import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchPhotos, fetchVideos, fetchGifs } from "../../api/mediaApi";

// Asynchronous thunk to fetch media based on type and query
export const searchMedia = createAsyncThunk(
    "search/searchMedia",
    async ({ query, type }, { rejectWithValue }) => {
        if (!query || query.trim() === "") return [];
        try {
            if (type === "photos") {
                const data = await fetchPhotos(query);
                return data.results || [];
            } else if (type === "videos") {
                const data = await fetchVideos(query);
                return data.videos || [];
            } else if (type === "gifs") {
                const data = await fetchGifs(query);
                return data.data || [];
            }
            return [];
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || 
                error.message || 
                "Failed to fetch media. Please check your network or API keys."
            );
        }
    }
);

const searchSlice = createSlice({
    name: "search",
    initialState: {
        query: "",
        activeTab: "photos", // "photos" | "videos" | "gifs" | "collections"
        results: [],
        loading: false,
        error: null,
    },

    reducers: {
        setQuery(state, action) {
            state.query = action.payload;
        },

        setActiveTab(state, action) {
            state.activeTab = action.payload;
            // Clear results when switching tab unless it is a search query that triggers update
            state.results = [];
            state.error = null;
        },

        clearResults(state) {
            state.results = [];
            state.query = "";
            state.error = null;
        },
    },

    extraReducers: (builder) => {
        builder
            .addCase(searchMedia.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(searchMedia.fulfilled, (state, action) => {
                state.loading = false;
                state.results = action.payload;
            })
            .addCase(searchMedia.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }
});

export const {
    setQuery,
    setActiveTab,
    clearResults,
} = searchSlice.actions;

export default searchSlice.reducer;
