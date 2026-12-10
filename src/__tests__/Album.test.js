import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import Album from "../components/Album/Album";

describe("Album tests", () => {

  const mockAlbum = {
    trackId: 1,
    artistName: "Metallica",
    collectionCensoredName: "Master of Puppets",
    artworkUrl100: "https://example.com/master-of-puppets.jpg"
  };

  beforeEach(() => {
    render(
      <MemoryRouter>
        <Album album={mockAlbum} />
      </MemoryRouter>
    );
  });

  it("should render the album correctly with mock data", () => {

    expect(
      screen.getByText("Master of Puppets")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Metallica")
    ).toBeInTheDocument();

  });

});