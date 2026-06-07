import axios from 'axios';

const UNSPLASH_KEY = import.meta.env.VITE_UNSPLASH_KEY;
const PEXELS_KEY = import.meta.env.VITE_PEXELS_KEY;
const GIPHY_KEY = import.meta.env.VITE_GIPHY_KEY;

const UNSPLASH_URL = "https://api.unsplash.com/search/photos/"
const PEXELS_URL =  "https://api.pexels.com/v1/videos/search"
const GIPHY_URL = 'https://api.giphy.com/v1/gifs/search'

export const fetchPhotos = async (query, page = 1, per_page=20) => {
    const response = await axios.get(`${UNSPLASH_URL}`, {
        params: { query, page, per_page },
        headers: {Authorization:`Client-ID ${UNSPLASH_KEY}`}
    })
    
    return response.data;
}

export const fetchVideos = async (query, per_page = 15) => {
    const response = await axios.get(`${PEXELS_URL}`, {
        params: { query, per_page },
        headers: {Authorization: PEXELS_KEY}
    })

    return response.data
    
}

export const fetchGifs = async (query, limit= 15) => {
    const response = await axios.get(`${GIPHY_URL}`, {
        params: {api_key:GIPHY_KEY, q: query, limit },
    })

    return response.data
    
}