import '../css/Favorite.css'
import { useMovieContext } from '../contexts/MovieContext'
import MovieCard from '../components/MovieCard'
function Favorite() {
    const { favorites } = useMovieContext();
    if (favorites) {
        return(
        <div className="favorites">
            <h2>Your Favorites </h2>
            <div className="movies-grid">
                {favorites.map((movie) => (
                    <MovieCard movie={movie} key={movie.id} />
                ))}
            </div>
        </div>
    )}
    return (
        <div className="favorite-empty">
            <h2>No Favorite movies yet</h2>
            <p>Star adding movies to your favorites and they will appear here!</p>
        </div>
    )
}
export default Favorite
// git init
// git add README.md
// git commit -m "first commit"
// git branch -M main
// git remote add origin https://github.com/Samandar2112/MovieCard.git
// git push -u origin main