import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import {FAILED, IDLE, LOADING, SUCCEEDED} from "../../interfaces/Status";
import axios from "axios";

export const fetchSongs = createAsyncThunk('songs/fetchSongs', async () => {
  const response = await axios.get('https://www.theaudiodb.com/api/v1/json/123/trending.php?country=us&type=itunes&format=albums');
  return response.data.trending;
});

const initialState = {
  songs: [],
  status: IDLE,
}

const librarySlice = createSlice({
  name: 'library',
  initialState,
  reducers: {
    addSong: (state, action) => {},
    removeSong: (state, action) => {}
  },
  extraReducers: (builder) => {
    builder.addCase(fetchSongs.pending, (state) => {
      state.status = LOADING;
      state.songs = [];
    }).addCase(fetchSongs.fulfilled, (state, action) => {

      state.songs = action.payload;
      console.log(action.payload);
      state.status = SUCCEEDED;
    }).addCase(fetchSongs.rejected, (state, action) => {
      state.status = FAILED;
      state.songs = [];
    });
  }
});

export const {addSong, removeSong} = librarySlice.actions;
export default librarySlice.reducer;