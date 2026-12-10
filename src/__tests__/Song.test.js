import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import Song from "../components/Song/Song";

describe("Song tests", () => {
  const mockSong = {
    idTrack: "1",
    idArtist: "100",
    intTrackNumber: "1",
    strTrack: "Battery",
    strAlbum: "Master of Puppets",
    strArtist: "Metallica",
    intDuration: "515000"
  };

  beforeEach(() => {
    render(
      <MemoryRouter>
        <Song song={mockSong} />
      </MemoryRouter>
    );
  });

  it("should display the song title, artist and album", () => {
    expect(
      screen.getByText("Battery")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Metallica")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Master of Puppets")
    ).toBeInTheDocument();
  });

  it("should call onAddSong with the song when save button is clicked", () => {
    const mockOnAddSong = jest.fn();

    render(
      <MemoryRouter>
        <Song
          song={mockSong}
          isAdded={true}
          onAddSong={mockOnAddSong}
        />
      </MemoryRouter>
    );

    const addButton = screen.getByRole("button", {
      name: `Save ${mockSong.strTrack}`
    });

    fireEvent.click(addButton);

    expect(mockOnAddSong).toHaveBeenCalledTimes(1);

    expect(mockOnAddSong).toHaveBeenCalledWith(mockSong);
  });
});