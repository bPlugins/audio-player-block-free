import { sanitizeCSSValue } from '../../../bpl-tools/utils/common';

// The Advanced settings are printed in the block's <style> tag, and anyone who can write a post can type
// their own block attributes. So only the four sections this plugin offers (padding, background, border and
// shadow, responsive) are passed on, and every value in them is checked first.

const POSITIONS = ['initial', 'center center', 'center left', 'center right', 'center top', 'left top', 'left bottom', 'right center', 'right top', 'right bottom', 'custom'];
const REPEATS = ['initial', 'repeat', 'repeat-x', 'repeat-y', 'no-repeat'];
const SIZES = ['initial', 'auto', 'cover', 'contain', 'custom'];
const ATTACHMENTS = ['initial', 'fixed', 'scroll'];

const isObject = (val) => !!val && 'object' === typeof val && !Array.isArray(val);
const obj = (val) => isObject(val) ? val : {};

// A missing value stays missing, so the default of the shared CSS helper is used.
const oneOf = (val, list) => undefined === val || list.includes(val) ? val : '';
const cssLength = (val) => /^-?\d*\.?\d+(px|%|em|rem|vw|vh)?$/.test(String(val ?? '').trim()) ? String(val).trim() : undefined;
const seconds = (val) => '' !== val && null !== val && Number(val) >= 0 ? Number(val) : 0.4;

// Every text in a group of values is reduced to one plain CSS value; the shape of the group stays the same.
const cleanDeep = (val) => {
	if (Array.isArray(val)) {
		return val.map(cleanDeep);
	}
	if (isObject(val)) {
		return Object.fromEntries(Object.entries(val).map(([key, item]) => [key, cleanDeep(item)]));
	}
	return 'string' === typeof val ? sanitizeCSSValue(val) : val;
};

const cleanImage = (img) => {
	const device = (val) => isObject(val) ? {
		position: oneOf(val.position, POSITIONS),
		xPosition: cssLength(val.xPosition),
		yPosition: cssLength(val.yPosition),
		attachment: oneOf(val.attachment, ATTACHMENTS),
		repeat: oneOf(val.repeat, REPEATS),
		size: oneOf(val.size, SIZES),
		customSize: cssLength(val.customSize)
	} : undefined;

	return {
		// The shared helper checks the protocol and removes quotes and brackets.
		url: 'string' === typeof img.url ? img.url.replace(/[\\<>{}]/g, encodeURIComponent) : '',
		desktop: device(img.desktop),
		tablet: device(img.tablet),
		mobile: device(img.mobile)
	};
};

const cleanBackground = (background) => {
	const { type = 'color', color, gradient, img } = obj(background);

	switch (type) {
		case 'color':
			return { type, color: cleanDeep(color) };
		case 'gradient':
			return { type, gradient: isObject(gradient) ? cleanDeep(gradient) : undefined };
		case 'image':
			return { type, img: cleanImage(obj(img)) };
		default:
			return { type: 'none' };
	}
};

const cleanBorderShadow = (state) => {
	const { border, radius, shadow } = obj(state);

	return {
		border: cleanDeep(border),
		radius: cleanDeep(radius),
		shadow: Array.isArray(shadow) ? cleanDeep(shadow) : undefined
	};
};

const cleanAdvanced = (advanced) => {
	const { dimension, background, borderShadow, responsive } = obj(advanced);
	const { desktop = false, tablet = false, mobile = false } = obj(responsive);

	return {
		dimension: { padding: cleanDeep(obj(obj(dimension).padding)) },
		background: {
			transition: seconds(obj(background).transition),
			normal: cleanBackground(obj(background).normal),
			hover: cleanBackground(obj(background).hover)
		},
		borderShadow: {
			transition: seconds(obj(borderShadow).transition),
			normal: cleanBorderShadow(obj(borderShadow).normal),
			hover: cleanBorderShadow(obj(borderShadow).hover)
		},
		responsive: { desktop: !!desktop, tablet: !!tablet, mobile: !!mobile }
	};
};
export default cleanAdvanced;
