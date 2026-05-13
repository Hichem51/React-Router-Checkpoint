import MovieCard from './MovieCard.jsx';

function MovieList({ movies }) {
  return (
    <section className="movie-list">
      {movies.map((movie) => (
        <MovieCard key={movie.title} movie={movie} />
      ))}
    </section>
  );
}

export default MovieList;
