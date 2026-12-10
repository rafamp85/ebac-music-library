import React, {ChangeEvent, useState} from "react";
import {SearchInput} from "./styles";
import {useDispatch, useSelector} from 'react-redux';
import {useLocation, useMatch} from "react-router";
import {fetchSearchSongs} from "../../redux/slices/searchSlice";
import Album from "../Album/Album";

const Search = () => {

  const dispatch = useDispatch<any>();
  const albums = useSelector((state: any) => state.search.albums);
  const loading = useSelector((state: any) => state.search.loading);
  const error = useSelector((state: any) => state.search.error);
  const hasSearched = useSelector((state: any) => state.search.hasSearched);
  const location = useLocation();
  const isSongList = useMatch("/song-list/:id");
  const isSavedSongs = useMatch("/saved");

  const [searchAlbum, setSearchAlbum] = useState<string>("");
  const [searchLocation, setSearchLocation] = useState<string | null>(null);

  const onSubmit = (e: ChangeEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const input = form.elements.namedItem("search") as HTMLInputElement;
    setSearchAlbum(input.value);

    setSearchLocation(location.key);
    dispatch(fetchSearchSongs(input.value));

    setSearchAlbum('');
  };

  let content;
  if (loading) {
    content = <p>Loading...</p>;
  } else if (error) {
    content = <p role="alert">Error: {error}</p>;
  } else if (albums.length > 0) {
    content = (
      <>
        {albums.map((album: any) => (
          <Album
            key={album.trackId}
            album={album}
          />
        ))}
      </>
    );
  } else if (hasSearched) {
    content = <p>No se encontraron resultados.</p>;
  }

  return (
    <section>
      <form onSubmit={onSubmit}>
        <SearchInput
          type="text"
          name="search"
          value={searchAlbum}
          onChange={(e: any) => setSearchAlbum(e.target.value)}
          placeholder="Busca tu artista favorito"
        />
      </form>

      {(!(isSongList || isSavedSongs) || searchLocation === location.key) && content}


    </section>
  )
}

export default Search;