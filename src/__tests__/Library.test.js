import { render, screen, fireEvent } from "@testing-library/react";
import { Provider } from "react-redux";

import Library from "../components/Library/Library";
import store from "../redux/store";
import { fetchSongs } from "../redux/slices/librarySlice";
import {configureStore} from "@reduxjs/toolkit";
import libraryReducer from "../redux/libraryReducer";
import searchReducer from "../redux/slices/searchSlice";
import artistReducer from "../redux/slices/artistSlice";
import songListReducer from "../redux/slices/songListSlice";
import savedSongsReducer from "../redux/slices/savedSongsSlice";
import {SUCCEEDED} from "../interfaces/Status";

jest.mock("../components/Artist/Artist", () => ({
  Artist: ({ idArtist }) => (
    <div data-testid="artist">
      Artist: {idArtist}
    </div>
  )
}));

describe("Library Component", () => {
  it("should display the library album list correctly", () => {
    const mockAlbums = [
      {
        idArtist: "111",
        strAlbum: "Master of Puppets",
        strArtist: "Metallica"
      },
      {
        idArtist: "222",
        strAlbum: "Back in Black",
        strArtist: "AC/DC"
      }
    ];

    store.dispatch(
      fetchSongs.fulfilled(mockAlbums)
    );

    render(
      <Provider store={store}>
        <Library />
      </Provider>
    );

    const artists = screen.getAllByTestId("artist");

    expect(artists).toHaveLength(2);

    expect(
      screen.getByText("Artist: 111")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Artist: 222")
    ).toBeInTheDocument();
  });

  it("should remove a saved song when clicking the delete button", () => {
    const mockSavedSong = {
      idTrack: "1",
      idArtist: "100",
      intTrackNumber: "1",
      strTrack: "Battery",
      strAlbum: "Master of Puppets",
      strArtist: "Metallica",
      intDuration: "312000"
    };

    const testStore = configureStore({
      reducer: {
        songs: libraryReducer,
        search: searchReducer,
        artist: artistReducer,
        songList: songListReducer,
        savedSongs: savedSongsReducer
      },
      preloadedState: {
        savedSongs: {
          songs: [mockSavedSong]
        }
      }
    });

    render(
      <Provider store={testStore}>
        <Library />
      </Provider>
    );

    // Antes del click existe
    expect(
      screen.getByText(
        "Battery — Metallica (Master of Puppets)"
      )
    ).toBeInTheDocument();

    // Botón Remove
    const removeButton = screen.getByRole("button", {
      name: "Remove Battery"
    });

    fireEvent.click(removeButton);

    // Después del click desaparece
    expect(
      screen.queryByText(
        "Battery — Metallica (Master of Puppets)"
      )
    ).not.toBeInTheDocument();
  });

  it('should display "No saved songs yet." when the library is empty', () => {
    const testStore = configureStore({
      reducer: {
        songs: libraryReducer,
        search: searchReducer,
        artist: artistReducer,
        songList: songListReducer,
        savedSongs: savedSongsReducer
      },
      preloadedState: {
        songs: {
          songs: [],
          status: SUCCEEDED
        },
        savedSongs: {
          songs: []
        }
      }
    });

    render(
      <Provider store={testStore}>
        <Library />
      </Provider>
    );

    expect(
      screen.getByText("No saved songs yet.")
    ).toBeInTheDocument();
  });
})
