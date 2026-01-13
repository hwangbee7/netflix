const API_KEY = 'bc18ace27eff6d31950ad9014640d527';
const API_URL = `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}&language=ko-KR&page=1`;
const POPULAR_API_URL = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=ko-KR&page=1`;
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

const moviesContainer = document.getElementById('moviesContainer');
const popularMoviesContainer = document.getElementById('popularMoviesContainer');

// API에서 영화 데이터 가져오기
async function fetchMovies() {
    try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        displayMovies(data.results);
    } catch (error) {
        console.error('영화 데이터를 가져오는 중 오류 발생:', error);
        moviesContainer.innerHTML = `
            <div class="error-message">
                <p>영화 정보를 불러올 수 없습니다.</p>
                <p>잠시 후 다시 시도해주세요.</p>
            </div>
        `;
    }
}

// 영화 카드 표시
function displayMovies(movies) {
    if (!movies || movies.length === 0) {
        moviesContainer.innerHTML = '<div class="loading">표시할 영화가 없습니다.</div>';
        return;
    }

    moviesContainer.innerHTML = movies.map(movie => {
        const posterPath = movie.poster_path 
            ? `${IMAGE_BASE_URL}${movie.poster_path}`
            : 'https://via.placeholder.com/500x750/333333/ffffff?text=No+Image';
        
        const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';
        const title = movie.title || '제목 없음';
        
        return `
            <div class="movie-card">
                <img 
                    src="${posterPath}" 
                    alt="${title}" 
                    class="movie-poster"
                    loading="lazy"
                >
                <div class="movie-info">
                    <h3 class="movie-title">${title}</h3>
                    <div class="movie-rating">⭐ ${rating}</div>
                </div>
            </div>
        `;
    }).join('');
}

// 인기 영화 데이터 가져오기
async function fetchPopularMovies() {
    try {
        const response = await fetch(POPULAR_API_URL);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        displayPopularMovies(data.results);
    } catch (error) {
        console.error('인기 영화 데이터를 가져오는 중 오류 발생:', error);
        popularMoviesContainer.innerHTML = `
            <div class="error-message">
                <p>인기 영화 정보를 불러올 수 없습니다.</p>
                <p>잠시 후 다시 시도해주세요.</p>
            </div>
        `;
    }
}

// 인기 영화 카드 표시
function displayPopularMovies(movies) {
    if (!movies || movies.length === 0) {
        popularMoviesContainer.innerHTML = '<div class="loading">표시할 영화가 없습니다.</div>';
        return;
    }

    popularMoviesContainer.innerHTML = movies.map(movie => {
        const posterPath = movie.poster_path 
            ? `${IMAGE_BASE_URL}${movie.poster_path}`
            : 'https://via.placeholder.com/500x750/333333/ffffff?text=No+Image';
        
        const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';
        const title = movie.title || '제목 없음';
        
        return `
            <div class="movie-card">
                <img 
                    src="${posterPath}" 
                    alt="${title}" 
                    class="movie-poster"
                    loading="lazy"
                >
                <div class="movie-info">
                    <h3 class="movie-title">${title}</h3>
                    <div class="movie-rating">⭐ ${rating}</div>
                </div>
            </div>
        `;
    }).join('');
}

// 페이지 로드 시 영화 데이터 가져오기
document.addEventListener('DOMContentLoaded', () => {
    fetchMovies();
    fetchPopularMovies();
});
