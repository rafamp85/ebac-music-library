import React, {useEffect, useRef, useState} from "react";
import axios from "axios";
import {useNavigate} from "react-router";
import {AlbumArticle, AlbumArtist, AlbumSection, AlbumTitle, AlbumImage} from "./styles";

type AlbumT = {
  trackId: number;
  artistName: string;
  collectionCensoredName: string;
  artworkUrl100: string;
}

type AudioDbAlbum = {
  idAlbum: string;
  strAlbum: string;
  strArtist: string;
  strAlbumThumb: string | null;
};

interface AlbumProps {
  album: AlbumT;
}

export const Album = ({album}: AlbumProps) => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const requestRef = useRef<AbortController | null>(null);

  const { collectionCensoredName, artistName, artworkUrl100 } = album;

  useEffect(() => () => requestRef.current?.abort(), []);

  const onSelectAlbum = async () => {
    if (requestRef.current) return;
    if (!artistName || !collectionCensoredName) {
      setError("No hay información suficiente para buscar el álbum.");
      return;
    }

    const controller = new AbortController();
    requestRef.current = controller;
    setIsLoading(true);
    setError("");

    try {
      console.log( artistName );
      console.log( collectionCensoredName );
      const response = await axios.get<{album: AudioDbAlbum[] | null}>(
        'https://www.theaudiodb.com/api/v1/json/123/searchalbum.php',
        {params: {s: artistName, a: collectionCensoredName}, signal: controller.signal}
      );

      console.log( response );
      if (controller.signal.aborted) return;

      const normalize = (value: string) => value.trim().toLocaleLowerCase();
      const matches = (response.data.album || []).filter((item) =>
        item.idAlbum && item.strArtist && item.strAlbum &&
        normalize(item.strArtist) === normalize(artistName) &&
        normalize(item.strAlbum) === normalize(collectionCensoredName)
      );

      console.log( matches );

      const ids = new Set(matches.map((item) => item.idAlbum));
      if (ids.size === 0) {
        setError("No se encontró este álbum en TheAudioDB.");
      } else if (ids.size > 1) {
        setError("Se encontraron varios álbumes coincidentes en TheAudioDB.");
      } else {
        console.log( ids );
        const matchedAlbum = matches[0];
        navigate(`/song-list/${encodeURIComponent(matchedAlbum.idAlbum)}`, {
          state: {idAlbum: matchedAlbum.idAlbum, album: matchedAlbum},
        });
      }
    } catch (err) {
      if (!controller.signal.aborted) {
        setError(err instanceof Error ? err.message : "No se pudo buscar el álbum.");
      }
    } finally {
      if (!controller.signal.aborted) {
        requestRef.current = null;
        setIsLoading(false);
      }
    }
  };

  return (
    <>
      <AlbumSection>
        <AlbumArticle>
          <AlbumTitle>{collectionCensoredName}</AlbumTitle>
          <AlbumArtist type="button" onClick={onSelectAlbum} disabled={isLoading}>
            {isLoading ? 'Buscando...' : artistName}
          </AlbumArtist>
          {error && <p role="alert">{error}</p>}
        </AlbumArticle>
        <AlbumImage
          src={artworkUrl100}
          alt={collectionCensoredName}
        />
      </AlbumSection>

    </>
  );
};

export  default Album;