import { __ } from "@wordpress/i18n";
import {
  InspectorControls,
  BlockControls,
  AlignmentToolbar,
} from "@wordpress/block-editor";
import { TabPanel } from "@wordpress/components";

import { getByDevice, setByDevice } from "../../../utils/functions";
import { tabController, updateData } from "../../../../../bpl-tools/utils/functions";
import ProCard from "./ProCard";
import Advanced from "../../../../../bpl-tools/Advanced";
import { generalStyleTabs } from "../../../utils/options";
import General from "./General/General";
import Style from "./Style/Style";

const Settings = ({ attributes, setAttributes, device, activeIndex, setActiveIndex }) => {
  const { advanced = {} } = attributes;
  // Made by WordPress (admin_url) in includes/Init.php, so it also works when WordPress is in a sub-folder.
  const pricingURL = window.bpmpEditorData?.pricingUrl || 'https://bplugins.com/products/audio-player-block/pricing/';

  const updateObj = (property, val, ...props) => {
    setAttributes({
      [property]: updateData(attributes[property], val, ...props),
    });
  };

  const props = {
    attributes,
    setAttributes,
    device,
    activeIndex,
    setActiveIndex,
    pricingURL,
  };

  return (
    <>
      <InspectorControls>

        <TabPanel
          className="bPlTabPanel"
          activeClass="activeTab"
          tabs={generalStyleTabs}
          onSelect={tabController}
        >
          {(tab) => (
            <>
              {"general" === tab.name && <General {...props} />}

              {"style" === tab.name && (
                <Style {...props} updateObj={updateObj} />
              )}

              {"advanced" === tab.name && (
                <Advanced
                  advanced={advanced}
                  onChange={(val) => setAttributes({ advanced: val })}
                  enabled={{
                    dimension: ["padding"],
                    background: ["normal", "hover"],
                    borderShadow: ["normal", "hover", "border", "shadow"],
                    responsive: true,
                  }}
                />
              )}
            </>
          )}
        </TabPanel>

        <ProCard planLink={pricingURL} />

      </InspectorControls>

      <BlockControls>
        <AlignmentToolbar
          label={__("Player Alignment", "audio-player-block")}
          value={getByDevice(attributes, "alignment", device)}
          onChange={(val) =>
            setByDevice(setAttributes, "alignment", device, val)
          }
          describedBy={__("Player Alignment", "audio-player-block")}
          alignmentControls={[
            {
              title: __("Left", "audio-player-block"),
              align: "left",
              icon: "align-left",
            },
            {
              title: __("Center", "audio-player-block"),
              align: "center",
              icon: "align-center",
            },
            {
              title: __("Right", "audio-player-block"),
              align: "right",
              icon: "align-right",
            },
          ]}
        />
      </BlockControls>

    </>
  );
};

export default Settings;
