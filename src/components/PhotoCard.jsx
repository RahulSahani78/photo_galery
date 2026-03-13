export default function PhotoCard({ photo, favourites, dispatch }) {

  const isFav = favourites.includes(photo.id);

  const toggleFav = () => {
    dispatch({
      type: "TOGGLE_FAV",
      payload: photo.id
    });
  };

  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden">

      <img
        src={photo.download_url}
        alt={photo.author}
        className="w-full h-48 object-cover"
      />

      <div className="flex justify-between items-center p-3">

        <p className="text-sm font-medium text-gray-700">
          {photo.author}
        </p>

        <button
          onClick={toggleFav}
          className="text-xl"
        >
          {isFav ? "❤️" : "🤍"}
        </button>

      </div>

    </div>
  );
}