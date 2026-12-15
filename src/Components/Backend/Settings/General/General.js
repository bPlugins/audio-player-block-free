import { __ } from "@wordpress/i18n";
import { PanelBody, SelectControl } from "@wordpress/components";
import { Notice } from "../../../../../../bpl-tools/Components";
import { themeSwitch } from "../../../../utils/functions";
import { themeOptions } from "../../../../utils/options";
import Item from "./Item";
import ItemsPanel from "../../Panel/ItemsPanel/ItemsPanel";

const General = ({ attributes, setAttributes, premiumProps, device }) => {
  const { options = {} } = attributes || {};
  const { theme } = options;

  return (
    <>
      <PanelBody className="bPlPanelBody" title={__("Add or Remove Audios", "audio-player-block")} >
        <SelectControl
          label={__("Select Theme", "audio-player-block")}
          labelPosition="left"
          help={__(
            "Some settings will change when you change the theme.",
            "audio-player-block"
          )}
          value={theme}
          options={themeOptions}
          onChange={(val) =>
            setAttributes(themeSwitch(val, attributes))
          }
        />
        <Notice status='premium' isIcon={true} className='mt10 mb20'>
          {__('The Pro version adds the OneHaash, Wooden, Lite and Card themes, auto play, loop, and options to hide player elements. The free version always shows all player elements.', 'audio-player-block')}
        </Notice>

        <ItemsPanel
          {...{ attributes, setAttributes, premiumProps, device }}
          arrKey="audioProperties"
          newItem={{
            title: "Green Chair",
            artist: "Diego Nava",
            cover: {
              id: null,
              url: "",
              alt: "",
              title: "",
              link: "",
            },
            audio: {
              id: null,
              url: "",
              title: "",
            },
          }}
          ItemSettings={Item}
          itemLabel="Audio"
          design="sortable"
        />
      </PanelBody>

    </>
  );
};
export default General;
