const BASE = 'https://api.themoviedb.org/3';
const API_KEY = process.env.TMDB_API_KEY;

if (!API_KEY) {
  throw new Error('TMDB_API_KEY is not set in env');
}

async function tmdbFetch(path: string) {
  const res = await fetch(`${BASE}${path}&api_key=${API_KEY}`, { next: { revalidate: 60 }});
  if (!res.ok) throw new Error(`TMDB fetch failed: ${res.status}`);
  return res.json();
}

export async function fetchPopular() {
  return tmdbFetch(`/movie/popular?language=en-US&page=1`);
}

export async function fetchTopRated() {
  return tmdbFetch(`/movie/top_rated?language=en-US&page=1`);
}

export async function fetchNowPlaying() {
  return tmdbFetch(`/movie/now_playing?language=en-US&page=1`);
}

export async function fetchMovieById(id: string) {
  return tmdbFetch(`/movie/${id}?language=en-US`);
}
