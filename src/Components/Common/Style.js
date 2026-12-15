import generateCSS from '../../../../bpl-tools/Advanced/generateCSS';
import { mobileBreakpoint, tabBreakpoint } from '../../../../bpl-tools/utils/data';
import { getColorsCSS, getTypoCSS } from '../../../../bpl-tools/utils/getCSS';
import { sanitizeCSSValue } from '../../../../bpl-tools/utils/common';

import { prefix } from '../../utils/data';
import { getByDevice } from '../../utils/functions';

// Every value from the block settings is cleaned before it goes into the <style> tag.
const css = (val, fallback = '') => sanitizeCSSValue(val) || fallback;
// The Custom CSS of the block is cleaned before it goes into the <style> tag: no tags, no @import,
// no script-like values and no remote url().
const safeCustomCSS = (v) => String(v || '')
	.replace(/<[^>]*>?/g, '')
	.replace(/@import[^;]*;?/gi, '')
	.replace(/expression\s*\(|javascript:|behavior\s*:|-moz-binding/gi, '')
	.replace(/url\s*\(\s*(['"]?)(?!data:image\/(?:png|jpe?g|gif|webp))[^)]*\)/gi, 'none');

const isValue = (property, val) => css(val) ? `${property}: ${css(val)};` : '';

const Style = ({ attributes, id, isBackend = false }) => {
	const { style = {}, advanced = {} } = attributes;
	const { height = {}, title = {}, artist = {}, thumbnail = {}, range = {}, controls = {}, time = {} } = style;
	const { input = {}, thumb = {} } = range;

	// Border, radius, opacity, range height and the seek thumb size and shadow are Pro settings.
	// The free version always uses its own fixed values for them.

	const mainSl = `#${id}`;
	const playerSl = `${mainSl} .${prefix}`;

	const thumbnailSl = `${playerSl} .thumbnail`;
	const titleSl = `${playerSl} .title`;
	const artistSl = `${playerSl} .artist`;

	const controlsSl = `${playerSl} .controls`;
	const controlSl = `${playerSl} .control`;
	const playPauseSl = `${controlsSl} .playPause`;
	const timeSl = `${playerSl} .time`;
	const progressSl = `${playerSl} .progress`;
	const progressFillSl = `${playerSl} .progressFill`;

	const rangeWebkitThumbSl = `${progressSl}::-webkit-slider-thumb`;
	const thumbCSS = `
		width: 16px;
		background: ${css(thumb.color, '#EE714B')};
		border-radius: 50%;
		outline: 4px solid white;
	`;

	return <style dangerouslySetInnerHTML={{
		__html: `
		${getTypoCSS('', title.typo || { fontSize: { desktop: '22px' } })?.googleFontLink}
		${getTypoCSS('', artist.typo || { fontSize: { desktop: '18px' } })?.googleFontLink}
		${getTypoCSS('', time.typo || { fontSize: { desktop: '22px' } })?.googleFontLink}
		${getTypoCSS(titleSl, title.typo || { fontSize: { desktop: '22px' } })?.styles}
		${getTypoCSS(artistSl, artist.typo || { fontSize: { desktop: '18px' } })?.styles}
		${getTypoCSS(timeSl, time.typo || { fontSize: { desktop: '22px' } })?.styles}
		
		${generateCSS(id, { ...advanced, css: safeCustomCSS(advanced?.css) }, isBackend)}

		${mainSl}{
			${isValue('text-align', getByDevice(attributes, 'alignment', 'desktop'))}
		}
		${playerSl}{
			${isValue('width', getByDevice(attributes, 'width', 'desktop'))}
			${isValue('height', height.desktop)}
		}

		${titleSl}{
			${getColorsCSS(title.colors || {})}
		}
		${artistSl}{
			${getColorsCSS(artist.colors || {})}
		}

		${thumbnailSl}{
			${isValue('width', thumbnail.width?.desktop)}
			border-radius: 16px;
		}
		${thumbnailSl}.sliderThumb{
			${isValue('height', thumbnail.sliderHeight?.desktop)}
		}

		${controlSl}{
			width: ${css(controls.size, '45px')};
			height: ${css(controls.size, '45px')};
			${getColorsCSS(controls.colors || { color: '#a0a0a0' })}
			padding: calc(${css(controls.size, '45px')} * .25);
		}

		${controlSl}:hover{
			${getColorsCSS(controls.hovColors || { color: '#9c9c9c', bg: '#d8d8d8' })}
		}

		${playPauseSl}{
			width: ${css(controls.playPauseSize, '60px')};
			height: ${css(controls.playPauseSize, '60px')};
			${getColorsCSS(controls.playPauseColors || { color: '#fff', bg: '#000' })}
			padding: calc(${css(controls.playPauseSize, '60px')} * .25);
		}

		${playPauseSl}.paused svg{
			margin-left: calc(${css(controls.playPauseSize, '60px')} * .05);
			margin-right: calc(${css(controls.playPauseSize, '60px')} * -.05);
		}

		${playPauseSl}:hover{
			${getColorsCSS(controls.playPauseHovColors || { color: '#fff', bg: '#222' })}
		}

		${timeSl}{
			${getColorsCSS(time.colors || { color: '#111', bg: '#0000' })}
			border-radius: 50px;
		}

		${progressSl}, ${progressFillSl}{
			height: 4px;
			border-radius: 8px;
		}

		${progressSl}{
			width: ${css(input.width?.desktop, '100%')};
			background: ${css(input.color, '#0003')};
		}

		${progressFillSl}{
			background: ${css(input.progressColor, '#000')};
		}

		${rangeWebkitThumbSl} {
			${thumbCSS}
		}

		${tabBreakpoint}{
			${mainSl}{
				${isValue('text-align', getByDevice(attributes, 'alignment', 'tablet'))}
			}
			${playerSl}{
				${isValue('width', getByDevice(attributes, 'width', 'tablet'))}
				${isValue('height', height.tablet)}
			}

			${thumbnailSl}{
				${isValue('width', thumbnail.width?.tablet)}
			}
			${thumbnailSl}.sliderThumb{
				${isValue('height', thumbnail.sliderHeight?.tablet)}
			}
		}

		${mobileBreakpoint}{
			${mainSl}{
				${isValue('text-align', getByDevice(attributes, 'alignment', 'mobile'))}
			}
			${playerSl}{
				${isValue('width', getByDevice(attributes, 'width', 'mobile'))}
				${isValue('height', height.mobile)}
			}

			${thumbnailSl}{
				${isValue('width', thumbnail.width?.mobile)}
			}
			${thumbnailSl}.sliderThumb{
				${isValue('height', thumbnail.sliderHeight?.mobile)}
			}
		}
		`.replace(/\s+/g, ' ')
	}} />
}
export default Style;