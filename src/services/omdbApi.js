const API_KEY = "baeaa923";
const BASE_URL = "https://www.omdbapi.com/";

const apiFetch = async (url) => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Network error: ${response.status}`);
  const data = await response.json();
  if (data.Response === "False") throw new Error(data.Error || "Something went wrong.");
  return data;
};

export const searchMovies = async (query, page = 1, type = "") => {
  const params = new URLSearchParams({ apikey: API_KEY, s: query, page: page.toString() });
  if (type && type !== "all") params.append("type", type);
  const data = await apiFetch(`${BASE_URL}?${params.toString()}`);
  return { movies: data.Search || [], totalResults: parseInt(data.totalResults, 10) || 0 };
};

export const getMovieDetails = async (imdbID) => {
  const params = new URLSearchParams({ apikey: API_KEY, i: imdbID, plot: "full" });
  return await apiFetch(`${BASE_URL}?${params.toString()}`);
};