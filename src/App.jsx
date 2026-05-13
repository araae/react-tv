//import useState react
import { useState } from "react";
import { shows as showsData } from "./shows/data";
import ShowSelection from "./ShowSelection";
import ShowDetails from "./ShowDetails";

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
