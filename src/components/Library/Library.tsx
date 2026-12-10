
import React, {useEffect, useState, useRef} from "react";
import {useSelector, useDispatch} from "react-redux";
import {LibraryTitle} from "./styles";
import {FAILED, IDLE, LOADING, SUCCEEDED} from "../../interfaces/Status";
import {fetchSongs} from "../../redux/slices/librarySlice";
import FeedbackModal from "../FeedbackModal/FeedbackModal";
import {removeSong} from "../../redux/slices/savedSongsSlice";
import {SongInfo} from "../../interfaces/SongInfo";
import {Artist} from "../Artist/Artist";

const Library = () => {

  const dispatch = useDispatch<any>();
  const albums = useSelector((state: any) => state.songs.songs);
  const status = useSelector((state: any) => state.songs.status);
  const hasSearched = useSelector((state: any) => state.search.hasSearched);

  const timeoutRef = useRef<number | null>(null);

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [modalMessage, setModalMessage] = useState<string>("");

  const savedSongs = useSelector((state: {savedSongs: {songs: SongInfo[]}}) => state.savedSongs.songs);

  useEffect(() => {
    status === IDLE && dispatch(fetchSongs());
  }, [dispatch, status]);

  if (hasSearched) return null;

  let content;
  switch (status) {
    case LOADING:
      content = <p>Loading...</p>;
      break;
    case SUCCEEDED:
      content = albums && albums.map((album: any) => (
        <Artist key={album.idArtist} idArtist={album.idArtist}/>
      ))
      break;
      case FAILED:
        content = <p>Failed to load albums.</p>;
        break;
    default:
      content = null;
  }

    // PUNTO 1 + 2 — Sección de canciones guardadas con botón de eliminación
    const renderSavedSongs = () => (
      <section>
        <LibraryTitle>Saved Songs</LibraryTitle>
        {savedSongs && savedSongs.length === 0 ? (
          <p style={{ padding: '0 20px' }}>No saved songs yet.</p>
        ) : (
          <ul>
            {savedSongs && savedSongs.map((song: any) => (
              <li key={song.idTrack} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 20px' }}>
                <span>{song.strTrack} — {song.strArtist} ({song.strAlbum})</span>
                <button
                    onClick={() => onRemoveSong(song)}
                    aria-label={`Remove ${song.strTrack}`}
                >
                  <i className="fa fa-minus" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    );

    const onRemoveSong = (song: SongInfo) => {
      dispatch(removeSong(song.idTrack));
      setModalMessage(`"${song.strTrack || "Song"}" was removed from saved songs.`);
      setIsModalOpen(true);

      if (timeoutRef.current) {
        window.clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = window.setTimeout(() => {
        setIsModalOpen(false);
      }, 1800);
    };

    return (
      <>
        <LibraryTitle>Library</LibraryTitle>
        {content}
        { renderSavedSongs() }

        <FeedbackModal
          isOpen={isModalOpen}
          title="Song removed"
          message={modalMessage}
          onClose={() => setIsModalOpen(false)}
        />
      </>
    )
}

export default Library