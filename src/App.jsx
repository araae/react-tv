//import useState react
import { useState } from "react";
import { tvShows as showsData } from "./shows/data";
import ShowSelection from "./shows/ShowSelection";
import ShowDetails from "./shows/ShowDetails";

// create function
// store shows and selected show in state
// render ShowSelection in header and ShowDetails in main
export default function App() {
  const [shows] = useState(showsData);
  const [selectedShow, setSelectedShow] = useState();

  return (
    <>
      <header>
        <ShowSelection shows={shows} setSelectedShow={setSelectedShow} />
      </header>
      <main>
        <ShowDetails show={selectedShow} />
      </main>
    </>
  );
}
