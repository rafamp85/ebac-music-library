import Header from "../components/Header/Header";
import {render, screen} from "@testing-library/react";
import {MemoryRouter} from "react-router";
import {Provider} from "react-redux";
import store from "../redux/store";


describe( "Header tests", () => {
  it("should only display the correct title", () => {
    render(
      <Provider store={store}>
        <MemoryRouter>
          <Header />
        </MemoryRouter>
      </Provider>
    )

    expect( screen.getByText("Music Lovers App") ).toBeInTheDocument();

    expect(
      screen.queryByText("Some additional content")
    ).not.toBeInTheDocument();
  });

})