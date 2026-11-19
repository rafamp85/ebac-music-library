import React, {useEffect} from "react";
import {useDispatch, useSelector} from "react-redux";
import {LOADING} from "../../interfaces/Status";
import {fetchArtist, getArtistKey} from "../../redux/slices/artistSlice";
import store from "../../redux/store";

import './styles.css';

interface ArtistProps {
  idArtist: string;
}

interface ArtistInfo {
  strArtist: string;
  strArtistThumb: string;
  strBiographyEN: string;
}

interface ArtistState {
  artist: {
    byId: Record<string, {
      artists: ArtistInfo[] | null;
      status: string;
      error: string | null;
    }>;
  };
}

export const Artist = ({idArtist}: ArtistProps) => {
  const dispatch = useDispatch<typeof store.dispatch>();
  const entry = useSelector((state: ArtistState) => state.artist.byId[getArtistKey(idArtist)]);

  useEffect(() => {
    if (idArtist) {
      dispatch(fetchArtist(idArtist));
    }
  }, [dispatch, idArtist]);

  const currentArtist = entry?.artists?.[0];

  return (
    <section>
      <h2>Artist Info</h2>
      {entry?.status === LOADING && <p>Loading...</p>}
      {entry?.error && <p>Error: {entry.error}</p>}
      {currentArtist && (
        <div className="artist-container">
          <h3>{currentArtist.strArtist}</h3>
          <div className="artist-info">
            <img className="artist-image" src={currentArtist.strArtistThumb} alt={currentArtist.strArtist} />
            <p className="artist-biography">{currentArtist.strBiographyEN}</p>
          </div>
        </div>
      )}
    </section>
  );
};