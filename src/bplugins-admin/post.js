import { __ } from '@wordpress/i18n';

import './post.scss';

// Copies the shortcode in the "Shortcode" column of the Audio Player list when it is clicked.
const copyShortcode = el => {
	const input = el.querySelector('input');
	const tooltip = el.querySelector('.tooltip');
	if (!input) {
		return;
	}

	const showCopied = () => {
		if (!tooltip) {
			return;
		}
		tooltip.textContent = __('Copied Successfully!', 'audio-player-block');
		setTimeout(() => {
			tooltip.textContent = __('Copy To Clipboard', 'audio-player-block');
		}, 1500);
	};

	input.select();
	input.setSelectionRange(0, input.value.length);

	if (window.navigator?.clipboard?.writeText) {
		window.navigator.clipboard.writeText(input.value).then(showCopied).catch(() => {
			document.execCommand('copy');
			showCopied();
		});
	} else {
		document.execCommand('copy');
		showCopied();
	}
};

document.addEventListener('click', e => {
	const el = e.target.closest?.('.bPlAdminShortcode[data-id]');
	if (el) {
		copyShortcode(el);
	}
});
