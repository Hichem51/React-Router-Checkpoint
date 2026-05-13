import { Link, useParams } from 'react-router-dom';

function MovieDetails({ movies }) {
  const { title } = useParams();
  const movie = movies.find((currentMovie) => currentMovie.title === decodeURIComponent(title));

  if (!movie) {
    return (
      <main className="app details-page">
        <Link className="back-link" to="/">
          Back to home
        </Link>
        <h1>Movie not found</h1>
      </main>
    );
  }

  return (
    <main className="app details-page">
      <Link className="back-link" to="/">
        Back to home
      </Link>

      <section className="movie-details">
        <div>
          <h1>{movie.title}</h1>
          <p>{movie.description}</p>
        </div>

        <iframe
          src={movie.trailerURL}
          title={`${movie.title} trailer`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </section>
    </main>
  );
}

export default MovieDetails;
