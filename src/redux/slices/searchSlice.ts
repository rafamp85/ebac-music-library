import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import axios from "axios";
import {ISearchState} from "../../interfaces/SearchInterface";

export const fetchSearchSongs = createAsyncThunk<any[], string, { rejectValue: string }>(
  'songs/fetchSearchSongs', async (artistName, { rejectWithValue }) => {
    const response = await axios.get(
      `https://itunes.apple.com/search?term=${encodeURIComponent(artistName)}&entity=song`
    );
    return response.data.results;
});

const initialState: ISearchState = {
  albums: [],
  loading: false,
  error: '',
  hasSearched: false,
}

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    resetResults: (state) => {
      state.albums = [];
      state.loading = false;
      state.error = '';
      state.hasSearched = false;
    }
  },
  extraReducers: (builder) => {
    builder.addCase( fetchSearchSongs.pending, (state) => {
      state.loading = true;
      state.error = '';
      state.hasSearched = true;
    }).addCase(fetchSearchSongs.fulfilled, (state, action) => {
      state.albums = action.payload;
      state.loading = false;
    }).addCase(fetchSearchSongs.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload ?? action.error.message ?? 'Failed to fetch songs';
    })
  }
});

export const {resetResults} = searchSlice.actions;
export default searchSlice.reducer;
