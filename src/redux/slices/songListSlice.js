import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import axios from "axios";
import {FAILED, LOADING, SUCCEEDED} from "../../interfaces/Status";

export const getAlbumKey = (idAlbum) => `album:${idAlbum}`;

export const fetchAlbumSongs = createAsyncThunk('songList/fetchAlbumSongs', async (/** @type {string} */ idAlbum) => {
  const response = await axios.get(
    `https://www.theaudiodb.com/api/v1/json/123/track.php?m=${encodeURIComponent(idAlbum)}`
  );
  return response.data.track;
});

export const fetchAlbumDetails = createAsyncThunk('songList/fetchAlbumDetails', async (/** @type {string} */ idAlbum) => {
  const response = await axios.get(
    `https://www.theaudiodb.com/api/v1/json/123/album.php?m=${encodeURIComponent(idAlbum)}`
  );
  return response.data.album;
});

const songListSlice = createSlice({
  name: 'songList',
  initialState: {byId: {}},
  reducers: {},
  extraReducers: (builder) => {
    const addRequestCases = (thunk, field) => {
      builder.addCase(thunk.pending, (state, action) => {
        const key = getAlbumKey(action.meta.arg);
        if (!state.byId[key]) {
          state.byId[key] = {};
        }
        state.byId[key][field] = {
          data: null,
          status: LOADING,
          error: null,
          requestId: action.meta.requestId,
        };
      }).addCase(thunk.fulfilled, (state, action) => {
        const request = state.byId[getAlbumKey(action.meta.arg)]?.[field];
        if (request && request.requestId === action.meta.requestId) {
          request.data = action.payload;
          request.status = SUCCEEDED;
          request.requestId = null;
        }
      }).addCase(thunk.rejected, (state, action) => {
        const request = state.byId[getAlbumKey(action.meta.arg)]?.[field];
        if (request && request.requestId === action.meta.requestId) {
          request.status = FAILED;
          request.error = action.error.message || 'Failed to fetch album data';
          request.requestId = null;
        }
      });
    };

    addRequestCases(fetchAlbumSongs, 'songs');
    addRequestCases(fetchAlbumDetails, 'album');
  },
});

export default songListSlice.reducer;
