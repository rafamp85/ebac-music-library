import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import App from "../App";

jest.mock("../components/Header/Header", () => ({
  __esModule: true,
  default: () => (
    <div data-testid="header">
      Header
    </div>
  )
}));

jest.mock("../components/Library/Library", () => ({
  __esModule: true,
  default: () => (
    <div data-testid="library">
      Library
    </div>
  )
}));

jest.mock("../components/Song/SongsList", () => ({
  __esModule: true,
  default: () => (
    <div data-testid="songs-list">
      Songs List
    </div>
  )
}));

jest.mock("../components/Song/SavedSongsList", () => ({
  __esModule: true,
  default: () => (
    <div data-testid="saved-songs-list">
      Saved Songs List
    </div>
  )
}));

jest.mock("../components/Song/SongDetails", () => ({
  __esModule: true,
  SongDetails: () => (
    <div data-testid="song-details">
      Song Details
    </div>
  )
}));

describe("App tests", () => {

  it("should render the Header component", () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );

    expect(
      screen.getByTestId("header")
    ).toBeInTheDocument();
  });

  it("should render the Library component on the root route", () => {
    render(
      <MemoryRouter initialEntries={["/"]}>
        <App />
      </MemoryRouter>
    );

    expect(
      screen.getByTestId("library")
    ).toBeInTheDocument();
  });

  it("should render SongsList on /song-list/:id", () => {
    render(
      <MemoryRouter initialEntries={["/song-list/123"]}>
        <App />
      </MemoryRouter>
    );

    expect(
      screen.getByTestId("songs-list")
    ).toBeInTheDocument();
  });

  it("should render SavedSongsList on /saved", () => {
    render(
      <MemoryRouter initialEntries={["/saved"]}>
        <App />
      </MemoryRouter>
    );

    expect(
      screen.getByTestId("saved-songs-list")
    ).toBeInTheDocument();
  });

  it("should render SongDetails on /song/:id", () => {
    render(
      <MemoryRouter initialEntries={["/song/456/"]}>
        <App />
      </MemoryRouter>
    );

    expect(
      screen.getByTestId("song-details")
    ).toBeInTheDocument();
  });
});