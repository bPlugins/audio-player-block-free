import { __ } from "@wordpress/i18n";

import Button from "../../../../../bpl-tools/Components/Button/Button";
import "../../../../../bpl-tools/ProControls/AdvertiseCard/style.scss";

// The Pro card at the bottom of the block settings. It names only what Audio Player Block Pro adds.
const ProCard = ({ planLink }) => (
  <div className="bPlAdvertiseCard getPro">
    <h4>{__("Audio Player Block Pro", "audio-player-block")}</h4>
    <p>{__("Pro adds four more themes, auto play, loop and more style settings.", "audio-player-block")}</p>

    <Button variant="primary" href={planLink} target="_blank" rel="noopener noreferrer">
      {__("See Pro plans", "audio-player-block")}
    </Button>
  </div>
);

export default ProCard;
