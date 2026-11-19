import {createSlice, PayloadAction} from "@reduxjs/toolkit";
import {SongInfo} from "../../interfaces/SongInfo";

interface SavedSongsState {
  songs: SongInfo[];
}

const initialState: SavedSongsState = {
  songs: [],
};

const savedSongsSlice = createSlice({
  name: 'savedSongs',
  initialState,
  reducers: {
    addSong: (state, action: PayloadAction<SongInfo>) => {
      if (!state.songs.some((song) => song.idTrack === action.payload.idTrack)) {
        state.songs.push(action.payload);
      }
    },
    removeSong: (state, action: PayloadAction<string>) => {
      state.songs = state.songs.filter((song) => song.idTrack !== action.payload);
    },
  },
});

export const {addSong, removeSong} = savedSongsSlice.actions;
export default savedSongsSlice.reducer;
