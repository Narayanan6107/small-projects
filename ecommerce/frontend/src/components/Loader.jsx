// Simple loading spinner shown while API data is being fetched
const Loader = () => {
  return (
    <div className="loader-wrap" aria-label="Loading...">
      <div className="spinner"></div>
    </div>
  );
};

export default Loader;
