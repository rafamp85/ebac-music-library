import {configureStore} from "@reduxjs/toolkit";
import libraryReducer from "./slices/librarySlice";
import searchReducer from "./slices/searchSlice";
import artistReducer from "./slices/artistSlice";
import songListReducer from "./slices/songListSlice";
import savedSongsReducer from "./slices/savedSongsSlice";

const store = configureStore({
  reducer: {
    songs: libraryReducer,
    search: searchReducer,
    artist: artistReducer,
    songList: songListReducer,
    savedSongs: savedSongsReducer
  }
});

export default store;