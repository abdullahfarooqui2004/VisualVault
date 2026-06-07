import { createSlice } from "@reduxjs/toolkit";

const loadInitialState = () => {
    try {
        const saved = localStorage.getItem("gifimage_collections");
        return saved ? JSON.parse(saved) : [];
    } catch (e) {
        console.error("Failed to load collections from localStorage:", e);
        return [];
    }
};

const collectionSlice = createSlice({
    name: "collection",
    initialState: {
        items: loadInitialState(),
    },
    reducers: {
        addToCollection(state, action) {
            const exists = state.items.some(item => item.id === action.payload.id);
            if (!exists) {
                state.items.push(action.payload);
                localStorage.setItem("gifimage_collections", JSON.stringify(state.items));
            }
        },
        removeFromCollection(state, action) {
            state.items = state.items.filter(item => item.id !== action.payload);
            localStorage.setItem("gifimage_collections", JSON.stringify(state.items));
        },
    },
});

export const { addToCollection, removeFromCollection } = collectionSlice.actions;
export default collectionSlice.reducer;
