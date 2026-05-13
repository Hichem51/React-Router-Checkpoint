function Filter({ titleFilter, ratingFilter, setTitleFilter, setRatingFilter }) {
  return (
    <div className="filter">
      <input
        type="text"
        placeholder="Filter by title"
        value={titleFilter}
        onChange={(event) => setTitleFilter(event.target.value)}
      />
      <input
        type="number"
        min="0"
        max="10"
        placeholder="Minimum rating"
        value={ratingFilter}
        onChange={(event) => setRatingFilter(event.target.value)}
      />
    </div>
  );
}

export default Filter;
