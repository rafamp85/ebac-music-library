import React, {useEffect} from "react";
import {useLocation, useNavigate, useParams} from "react-router";
import Song from './Song';
import {SongListContainer, SongListArticle, SongListDiv, SongListImage, SongListTitle} from "./styles";
import {useDispatch, useSelector} from "react-redux";
import {addSong} from "../../redux/slices/savedSongsSlice";
import {SongInfo} from "../../interfaces/SongInfo";
import {LOADING} from "../../interfaces/Status";
import {fetchAlbumDetails, fetchAlbumSongs, getAlbumKey} from "../../redux/slices/songListSlice";
import store from "../../redux/store";

type AlbumInfo = {
  strAlbum?: string;
  strAlbumThumb?: string;
};

type RequestState<T> = {
  data: T | null;
  status: string;
  error: string | null;
};

type SongListState = {
  songList: {
    byId: Record<string, {
      songs?: RequestState<SongInfo[]>;
      album?: RequestState<AlbumInfo[]>;
    }>;
  };
};

export const SongsList = () => {
  const dispatch = useDispatch<typeof store.dispatch>();
  const navigate = useNavigate();

  const location = useLocation();
  const params = useParams();
  const idFromParams = params.id as string | undefined;
  const idAlbum = idFromParams || location.state?.idAlbum || '';
  const albumFromState = location.state?.album || null;

  const entry = useSelector((state: SongListState) => state.songList.byId[getAlbumKey(idAlbum)]);
  const songs = entry?.songs?.data;
  const albumDetails = entry?.album?.data;
  const album = albumFromState || albumDetails?.[0] || null;

  useEffect(() => {
    console.log(idAlbum);
    if (idAlbum) {
      dispatch(fetchAlbumSongs(idAlbum));
      dispatch(fetchAlbumDetails(idAlbum));
    }
  }, [dispatch, idAlbum]);

  const onAddSong = (song: SongInfo) => {
    dispatch(addSong(song));
    navigate('/saved');
  };

  return (
    <SongListContainer>
      <SongListArticle>
        <SongListTitle>{album?.strAlbum || 'Album'}</SongListTitle>
        {album?.strAlbumThumb && <SongListImage src={album.strAlbumThumb} alt={album.strAlbum || 'Album cover'}/>}
      </SongListArticle>

      <SongListDiv>
        {!idAlbum && <p>Selecciona un álbum para ver las canciones.</p>}
        {(entry?.songs?.status === LOADING || entry?.album?.status === LOADING) && <p>Cargando...</p>}
        {entry?.songs?.error && <p>Error: {entry.songs.error}</p>}
        {entry?.album?.error && <p>Error: {entry.album.error}</p>}
        {
          songs?.map((song) => (
            <Song
              key={song.idTrack}
              song={song}
              isAdded={true}
              onAddSong={onAddSong}
            />
          ))
        }
      </SongListDiv>

    </SongListContainer>
  );
};

export default SongsList;