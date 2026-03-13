import { useReducer, useState, useMemo, useCallback, useEffect } from "react";
import useFetchPhotos from "../hooks/useFetchPhotos";
import { favouriteReducer } from "../reducers/favouriteReducer";
import PhotoCard from "./PhotoCard";

const initialFav = JSON.parse(localStorage.getItem("favs")) || [];

export default function Gallery() {

  const { photos, loading, error } = useFetchPhotos();

  const [search, setSearch] = useState("");

  const [favourites, dispatch] = useReducer(
    favouriteReducer,
    initialFav
  );

  useEffect(() => {
    localStorage.setItem("favs", JSON.stringify(favourites));
  }, [favourites]);

  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
  }, []);

  const filteredPhotos = useMemo(() => {
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(search.toLowerCase())
    );
  }, [photos, search]);

 if (loading)
  return (
    <p className="text-center text-lg mt-10">
      Loading photos...
    </p>
  );
  if (error)
  return (
    <p className="text-center text-red-500 mt-10">
      {error}
    </p>
  );

  return (
    <div className="p-6">

      <input
  type="text"
  placeholder="Search by author..."
  className="w-full md:w-1/2 mx-auto block border border-gray-300 rounded-lg px-4 py-2 mb-6 focus:outline-none focus:ring-2 focus:ring-blue-400"
  onChange={handleSearch}
/>

     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

        {filteredPhotos.map((photo) => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            favourites={favourites}
            dispatch={dispatch}
          />
        ))}

      </div>

    </div>
  );
}