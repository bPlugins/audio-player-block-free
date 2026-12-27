/**
 * Webpack loader for the shared bPlugins components (bpl-tools) that are bundled into this plugin.
 *
 * The bpl-tools source files are shared by several plugins and are never changed here. This loader only
 * changes the copy that goes into this plugin's build: the video background option of the Background panel and default texts of the Feature Comparison page that
 * talk about "unlocking" are replaced with plain texts. The plugin passes its own texts as well (see
 * compareText in src/bplugins-admin/utils/data.js), so these defaults are never shown.
 */
const REPLACEMENTS = [
  ["'Ready to unlock everything?'", "'Want the Pro features?'"],
  ["'See exactly what unlocks when you upgrade.'", "'The Pro column lists what the Pro version adds.'"],
  // Background: the video background type is a Pro feature, so the free copy never offers it.
  ["enabled, isPremium }) =>", "enabled }) =>"],
  ["isVideo={isPremium}", "isVideo={false}"],
  // The Widgets screen and the Customizer have no post editor store; the settings then show the desktop values.
  ["const { getDeviceType } = select('core/editor');", "const getDeviceType = () => select('core/editor')?.getDeviceType?.() || 'Desktop';"],
];

module.exports = function freeTextLoader(source) {
  let result = source;
  REPLACEMENTS.forEach(([search, replace]) => {
    result = result.split(search).join(replace);
  });
  return result;
};
