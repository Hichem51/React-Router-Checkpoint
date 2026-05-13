import { Link } from 'react-router-dom';

function MovieCard({ movie }) {
  const fallbackPoster = `data:image/svg+xml,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="500" height="750" viewBox="0 0 500 750">
      <rect width="500" height="750" fill="#1f2937"/>
      <text x="250" y="360" fill="#f9fafb" font-family="Arial" font-size="42" font-weight="700" text-anchor="middle">${movie.title}</text>
      <text x="250" y="420" fill="#facc15" font-family="Arial" font-size="30" font-weight="700" text-anchor="middle">${movie.rating}/10</text>
    </svg>
  `)}`;

  return (
    <Link className="movie-card" to={`/movies/${encodeURIComponent(movie.title)}`}>
      <img
        src={movie.posterURL}
        alt={movie.title}
        onError={(event) => {
          event.currentTarget.onerror = null;
          event.currentTarget.src = fallbackPoster;
        }}
      />
      <div className="movie-info">
        <div className="movie-heading">
          <h2>{movie.title}</h2>
          <span>{movie.rating}/10</span>
        </div>
        <p>{movie.description}</p>
      </div>
    </Link>
  );
}

export default MovieCard;
