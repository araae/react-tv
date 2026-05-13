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
  const [selectedEpisode, setSelectedEpisode] = useState(null);

  if (!show) {
    return (
      <section>
        <p>Please select a show to view its details!</p>
      </section>
    );
  }

  return (
    <section className="show-details">
      <EpisodeList
        episodes={show.episodes}
        setSelectedEpisode={setSelectedEpisode}
      />
      <EpisodeDetails episode={selectedEpisode} />
    </section>
  );
}
