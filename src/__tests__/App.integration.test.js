import { configureStore } from "@reduxjs/toolkit";
import { Provider, useDispatch } from "react-redux";
import { fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, useNavigate } from "react-router";

import App from "../App";
import savedSongsReducer, {
  addSong
} from "../redux/slices/savedSongsSlice";
import libraryReducer from "../redux/slices/librarySlice";
import searchReducer from "../redux/slices/searchSlice";
import artistReducer from "../redux/slices/artistSlice";
import songListReducer from "../redux/slices/songListSlice";


jest.mock("../components/Song/SongsList", () => {
  const React = require("react");
  const { useDispatch } = require("react-redux");
  const { useNavigate } = require("react-router");
  const {
    addSong
  } = require("../redux/slices/savedSongsSlice");

  const mockSong = {
    idTrack: "1",
    idArtist: "100",
    intTrackNumber: "1",
    strTrack: "Battery",
    strAlbum: "Master of Puppets",
    strArtist: "Metallica",
    intDuration: "312000"
  };

  const MockSongsList = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleAddSong = () => {
      dispatch(addSong(mockSong));
      navigate("/saved");
    };

    return (
      <div>
        <p>Battery</p>

        <button
          type="button"
          onClick={handleAddSong}
        >
          Agregar a mi biblioteca
        </button>
      </div>
    );
  };

  return {
    __esModule: true,
    default: MockSongsList
  };
});

describe("App integration tests", () => {
  it("should add a song and display it in Saved Songs", () => {
    const testStore = configureStore({
      reducer: {
        songs: libraryReducer,
        search: searchReducer,
        artist: artistReducer,
        songList: songListReducer,
        savedSongs: savedSongsReducer
      }
    });

    render(
      <Provider store={testStore}>
        <MemoryRouter initialEntries={["/song-list/album-1"]}>
          <App />
        </MemoryRouter>
      </Provider>
    );

    expect(
      screen.getByText("Battery")
    ).toBeInTheDocument();

    const addButton = screen.getByRole("button", {
      name: "Agregar a mi biblioteca"
    });

    fireEvent.click(
      screen.getByRole("button", {
        name: "Agregar a mi biblioteca"
      })
    );

    expect(
      screen.getByRole("heading", {
        name: "Saved Songs"
      })
    ).toBeInTheDocument();

    expect(
      screen.getByText("Battery")
    ).toBeInTheDocument();

    expect(
      screen.queryByText("No saved songs yet.")
    ).not.toBeInTheDocument();
  });
});