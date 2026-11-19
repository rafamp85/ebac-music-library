import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import axios from "axios";
import {FAILED, LOADING, SUCCEEDED} from "../../interfaces/Status";

export const getArtistKey = (idArtist) => `artist:${idArtist}`;

export const fetchArtist = createAsyncThunk('artist/fetchArtist', async (/** @type {string} */ idArtist) => {
  const response = await axios.get(
    `https://www.theaudiodb.com/api/v1/json/123/artist.php?i=${encodeURIComponent(idArtist)}`
  );
  return response.data.artists;
});

const initialState = {
  byId: {},
};

const artistSlice = createSlice({
  name: 'artist',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchArtist.pending, (state, action) => {
      state.byId[getArtistKey(action.meta.arg)] = {
        artists: [],
        status: LOADING,
        error: null,
        requestId: action.meta.requestId,
      };
    }).addCase(fetchArtist.fulfilled, (state, action) => {
      const entry = state.byId[getArtistKey(action.meta.arg)];
      if (entry && entry.requestId === action.meta.requestId) {
        entry.artists = action.payload;
        entry.status = SUCCEEDED;
        entry.requestId = null;
      }
    }).addCase(fetchArtist.rejected, (state, action) => {
      const entry = state.byId[getArtistKey(action.meta.arg)];
      if (entry && entry.requestId === action.meta.requestId) {
        entry.status = FAILED;
        entry.error = action.error.message || 'Failed to fetch artist';
        entry.requestId = null;
      }
    });
  },
});

export default artistSlice.reducer;
