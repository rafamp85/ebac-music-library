
import {fireEvent, render, screen} from "@testing-library/react";
import {MemoryRouter} from "react-router";
import {Provider} from "react-redux";
import store from "../redux/store";
import Search from "../components/Search/Search";


describe( "Search tests", () => {
  beforeEach(() => {
    render(
      <Provider store={store}>
        <MemoryRouter>
          <Search />
        </MemoryRouter>
      </Provider>
    );
  });

  it( 'should render the search input', () => {
    const searchInput = screen.getByPlaceholderText( "Busca tu artista favorito" );

    expect( searchInput ).toBeInTheDocument();
    expect( searchInput).toHaveAttribute("type", "text");
    expect( searchInput).toHaveAttribute("name", "search");
  });

  it( "should allow the user to type in the search input", () => {
    const searchInput = screen.getByPlaceholderText("Busca tu artista favorito");

    fireEvent.change( searchInput, {
      target: {
        value: "Metallica"
      }
    });

    expect(searchInput).toHaveValue("Metallica");
    fireEvent.submit(searchInput.closest("form"));
    expect(searchInput).toHaveValue("");
  })
})