//import useState from react, episodeList and episodeDetails
import { useState } from "react";
import { EpisodeList } from "./episodes/EpisodeList";
import { EpisodeDetails } from "./episodes/EpisodeDetails";

//create and export ShowDetail function
//store episodes that are selected in state
//if no show is selected ask used to select one
//if show is selected show episode detail
//pass the show episodes and the selection function to components
export default function ShowDetails({ show }) {
  const [selectedEpisode, setSelectedEpisode] = useState();

  if (!show) {
    return <p className="show-details">Please select a show.</p>;
  }

  return (
    <div className="show-details">
      <EpisodeList
        name={show.name}
        episodes={show.episodes}
        selectedEpisode={selectedEpisode}
        setSelectedEpisode={setSelectedEpisode}
      />
      <EpisodeDetails />
    </div>
  );
}
