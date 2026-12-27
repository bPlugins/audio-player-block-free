/**
 * Webpack plugin: leaves out the shared bPlugins (bpl-tools) styles that this plugin does not use.
 *
 * The shared style files hold the styles of every shared control and dashboard part. A selector is dropped only when
 * it names a class of the shared library (see SHARED) that does not occur in the script the style file belongs to.
 * Styles of this plugin, WordPress and other libraries are never dropped. bpl-tools itself is not changed.
 */
const SHARED = /^(bPl[A-Z]\w*|bpl[A-Z]\w*|CalendarDay\w*|DayPickerNavigation\w*|css-\w+-\w*Wrapper|flex\d|(gap|m[tblr])\d+|helpItem|helpTooltip|rateUs|onSale)$/;

const splitSelectors = (list) => {
	const parts = [''];
	let depth = 0;
	for (const ch of list) {
		if (ch === '(' || ch === '[') depth++;
		if (ch === ')' || ch === ']') depth--;
		if (ch === ',' && depth === 0) parts.push('');
		else parts[parts.length - 1] += ch;
	}
	return parts;
};

module.exports = class DropUnusedSharedCss {
	// files: { 'style.css': 'script.js' }
	constructor(files) {
		this.files = files;
	}
	apply(compiler) {
		compiler.hooks.thisCompilation.tap('DropUnusedSharedCss', (compilation) => {
			const { Compilation, sources } = compiler.webpack;
			compilation.hooks.processAssets.tap({ name: 'DropUnusedSharedCss', stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE + 3 }, (assets) => {
				Object.entries(this.files).forEach(([style, script]) => {
					if (!assets[style] || !assets[script]) return;
					const js = assets[script].source().toString();
					const isUnused = (selector) => (selector.replace(/:not\([^)]*\)|\[[^\]]*\]/g, '').match(/\.-?[A-Za-z_][\w-]*/g) || [])
						.some((name) => SHARED.test(name.slice(1)) && !js.includes(name.slice(1)));
					const css = assets[style].source().toString();
					const cleaned = css
						.replace(/([^{};@]+)\{([^{}]*)\}/g, (rule, selectors, body) => {
							const kept = splitSelectors(selectors).filter((s) => !isUnused(s));
							return kept.length ? `${kept.join(',')}{${body}}` : '';
						})
						.replace(/@media[^{}]*\{\s*\}/g, '');
					if (cleaned !== css) {
						compilation.updateAsset(style, new sources.RawSource(cleaned));
					}
				});
			});
		});
	}
};
