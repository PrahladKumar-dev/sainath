import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Home from "./pages/Home";
import SearchResults from "./pages/SearchResults";
import SeatSelection from "./pages/SeatSelection";
import Ticket from "./pages/Ticket";

export default function App() {

  return (

    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/search-results"
          element={<SearchResults />}
        />

        <Route
          path="/seat-selection"
          element={<SeatSelection />}
        />

        <Route
          path="/ticket"
          element={<Ticket />}
        />

      </Routes>

    </BrowserRouter>
  );
}