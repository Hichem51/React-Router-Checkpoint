import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Filter from './components/Filter.jsx';
import MovieDetails from './components/MovieDetails.jsx';
import MovieList from './components/MovieList.jsx';
import './style.css';

const initialMovies = [
  {
    title: 'Inception',
    description: 'A thief enters dreams to steal secrets and faces one last impossible job.',
    posterURL: '/posters/inception.jpg',
    rating: 8.8,
    trailerURL: 'https://www.youtube.com/embed/YoHD9XEInc0'
  },
  {
    title: 'Interstellar',
    description: 'A group of explorers travels through a wormhole to find humanity a new home.',
    posterURL: '/posters/interstellar.jpg',
    rating: 8.7,
    trailerURL: 'https://www.youtube.com/embed/zSWdZVtXT7E'
  },
  {
    title: 'Breaking Bad',
    description: 'A chemistry teacher becomes a criminal mastermind after a life-changing diagnosis.',
    posterURL: '/posters/breaking-bad.jpg',
    rating: 9.5,
    trailerURL: 'https://www.youtube.com/embed/HhesaQXLuRY'
  }
];

function Home({ movies, setMovies }) {
  const [titleFilter, setTitleFilter] = useState('');
  const [ratingFilter, setRatingFilter] = useState('');
  const [newMovie, setNewMovie] = useState({
    title: '',
    description: '',
    posterURL: '',
    rating: '',
    trailerURL: ''
  });

  const filteredMovies = movies.filter((movie) => {
    const matchesTitle = movie.title.toLowerCase().includes(titleFilter.toLowerCase());
    const matchesRating = ratingFilter === '' || movie.rating >= Number(ratingFilter);
    return matchesTitle && matchesRating;
  });

  const handleChange = (event) => {
    setNewMovie({ ...newMovie, [event.target.name]: event.target.value });
  };

  const addMovie = (event) => {
    event.preventDefault();
    if (!newMovie.title || !newMovie.description || !newMovie.posterURL || newMovie.rating === '' || !newMovie.trailerURL) {
      return;
    }

    setMovies([...movies, { ...newMovie, rating: Number(newMovie.rating) }]);
    setNewMovie({ title: '', description: '', posterURL: '', rating: '', trailerURL: '' });
    setTitleFilter('');
    setRatingFilter('');
  };

  return (
    <main className="app">
      <header>
        <h1>Movie App</h1>
        <Filter
          titleFilter={titleFilter}
          ratingFilter={ratingFilter}
          setTitleFilter={setTitleFilter}
          setRatingFilter={setRatingFilter}
        />
      </header>

      <form className="add-form" onSubmit={addMovie}>
        <input name="title" type="text" placeholder="Title" value={newMovie.title} onChange={handleChange} required />
        <input
          name="description"
          type="text"
          placeholder="Description"
          value={newMovie.description}
          onChange={handleChange}
          required
        />
        <input
          name="posterURL"
          type="url"
          placeholder="Poster URL"
          value={newMovie.posterURL}
          onChange={handleChange}
          required
        />
        <input
          name="trailerURL"
          type="url"
          placeholder="Trailer embed URL"
          value={newMovie.trailerURL}
          onChange={handleChange}
          required
        />
        <input
          name="rating"
          type="number"
          min="0"
          max="10"
          step="0.1"
          placeholder="Rating"
          value={newMovie.rating}
          onChange={handleChange}
          required
        />
        <button type="submit">Add Movie</button>
      </form>

      <MovieList movies={filteredMovies} />
    </main>
  );
}

function App() {
  const [movies, setMovies] = useState(initialMovies);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home movies={movies} setMovies={setMovies} />} />
        <Route path="/movies/:title" element={<MovieDetails movies={movies} />} />
      </Routes>
    </BrowserRouter>
  );
}

createRoot(document.getElementById('root')).render(<App />);
