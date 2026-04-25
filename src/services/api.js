// services/Api.js
const API_KEY = "04ecd4d545af455430d81b1c59da27ac";
const BASE_URL = "https://api.themoviedb.org/3";

export const getPopularMovies = async () => {
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
    const date = await response.json();
    return date.results; // 'data' bilan ishlaymiz
};

export const searchMovies = async (query) => {
    const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`);
    const date = await response.json();
    return date.results;
};