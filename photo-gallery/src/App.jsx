import { useCallback, useMemo, useReducer, useState } from "react";
import useFetchPhotos from "./hooks/useFetchPhotos";
import { favoritesReducer, initialState } from "./reducers/favoritesReducer";
import PhotoCard from "./components/PhotoCard";

function App(){

  const {photos, loading, error}= useFetchPhotos();

  const [state,dispatch]= useReducer(
    favoritesReducer,
    initialState
  );

  const [ search, setSearch]=useState("");

  const handleSearch = useCallback((e)=>{
    setSearch(e.target.value);
  },[]);


  const filteredPhotos = useMemo(()=>{

    return photos.filter((photos)=>
    photos.author
  .toLowerCase()
  .includes(search.toLowerCase())
);

  }, [photos, search]);

  const toggleFavorite = (photo)=>{

    dispatch({
      type: "TOGGLE_FAVORITE",
      payload: photo

    });

  };

  if(loading){
    return(
      <h1 className="text-3xl text-center mt-10">Loading Photos.....</h1>

    );
  }

  if(error){
    return<h1>{error}</h1>
  }


  return(
    <div className="p-8">
      <h1 className="4xl font-bold text-center mb-8">Photo Gallery</h1>
      <input type="text"
      placeholder="Search by author..."
      className="border p-2 mb-6 w-full"
      onChange={handleSearch} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredPhotos.map((photos)=>(

          <PhotoCard
          key={photos.id}
          photo={photos}
          toggleFavorite={toggleFavorite}
          isFavorite={(state.favorites || []).some((fav)=> fav.id === photos.id)}/>

        ))}
      </div>

    </div>
    
  )







}
export default App