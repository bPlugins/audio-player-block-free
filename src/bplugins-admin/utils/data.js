import React from 'react';
import { __, sprintf } from '@wordpress/i18n';
import { gutenbergTabIcon, shortcodeTabIcon, elementorTabIcon } from "./icons";

const slug = 'audio-player-block';

export const dashboardInfo = (info) => {
	const { version, isPremium, hasPro, deleteDataOnUninstall, uninstallNonce, adminUrl = '' } = info;

	const proSuffix = isPremium ? ' Pro' : '';

	return {
		name: `Audio Player Block${proSuffix}`,
		displayName: `Audio Player Block${proSuffix} - Advanced Block for Embedding Audio Files`,
		description: 'Audio Player Block for embedding a beautiful audio player on the WordPress website. It supports multiple audios as a playlist and you can select a single audio file to make a non playlist player.',
		slug,
		version,
		isPremium,
		hasPro,
		deleteDataOnUninstall,
		uninstallNonce,
		adminUrl,
		displayOurPlugins: true,
		media: {
			logo: `https://ps.w.org/${slug}/assets/icon-128x128.png`,
			banner: `https://ps.w.org/${slug}/assets/banner-772x250.png`,
			thumbnail: `https://bplugins.com/wp-content/themes/b-technologies/assets/images/products/${slug}.png`,
		},
		pages: {
			org: `https://wordpress.org/plugins/${slug}/`,
			landing: `https://bplugins.com/products/${slug}/`,
			// docs: `https://bplugins.com/docs/${slug}/`,
			docs: `https://wordpress.org/plugins/${slug}/#installation`,
			pricing: `https://bplugins.com/products/${slug}/pricing`,
			featureRequest: `https://bplugins.com/products/${slug}/roadmap-and-ideas/`
		},
		freemius: {
			product_id: 17222,
			plan_id: 28715,
			public_key: 'pk_44dc77a45966f6bb4960f3efe87d5',
		},
		startButton: {
			label: 'Start Now',
			url: `${adminUrl}post-new.php?post_type=audio_player_block`
		}
	}
}

export const demoInfo = {
	// allInOneLabel: 'See All Demos',
	// allInOneLink: 'https://audioplayerwp.com/all-demos-in-one-place/',
	demos: [
		{
			"title": "Default Player",
			// "url": 'https://bblockswp.com/demo/audio-player-block-default/',
			"url": 'https://i.ibb.co.com/nM1WrN5n/default.png',
			"icon": <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 512 512">
				<path d="M470 64L192 128v214.3A64 64 0 1 0 224 384V197.7l214-49.3V278.3A64 64 0 1 0 470 384V64z" />
			</svg>,
			"type": 'image'
		},
		{
			"title": "Slider Player",
			// "url": "https://bblockswp.com/demo/audio-player-block-slider/",
			"url": "https://i.ibb.co.com/F4j4GFJV/slider.png",
			"icon": <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 512 512">
				<path d="M96 128h320v32H96zm64 112h256v32H160zm-64 112h320v32H96zM128 96h64v96h-64zm192 112h64v96h-64zm-128 112h64v96h-64z" />
			</svg>,
			"type": 'image'
		},
		{
			"title": "One Hash Player",
			// "url": "https://bblockswp.com/demo/audio-player-block-onehash/",
			"url": "https://i.ibb.co.com/F444QSpK/onehaash.png",
			"icon": <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 512 512">
				<path d="M181 64h48l-20 128h86l20-128h48l-20 128h77v48h-85l-16 96h85v48h-93l-20 128h-48l20-128h-86l-20 128h-48l20-128H64v-48h85l16-96H64v-48h93l20-128zm22 176l-16 96h86l16-96h-86z" />
			</svg>,
			"type": 'image'
		},
		{
			"title": "Wooden Player",
			// "url": "https://bblockswp.com/demo/audio-player-block-wooden/",
			"url": "https://i.ibb.co.com/fG8SZr0Y/wooden.png",
			"icon": <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 512 512">
				<path d="M272 32l160 224h-96v96h64L256 480 112 352h64v-96H80L240 32h32z" />
			</svg>,
			"type": 'image'
		},
		{
			"title": "Lite Player",
			// "url": "https://bblockswp.com/demo/audio-player-block-lite/",
			"url": "https://i.ibb.co.com/twQWF2M4/lite.png",
			"icon": <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 512 512">
				<path d="M512 32C320 32 96 224 96 416c0 35 29 64 64 64 192 0 384-224 384-416 0-35-29-64-64-64zM160 416c0-128 160-320 288-320 0 128-192 288-320 288-18 0-32 14-32 32 0 0 0 0 0 0 0-18 14-32 32-32z" />
			</svg>,
			"type": 'image'
		},
		{
			"title": "Card Player",
			// "url": "https://bblockswp.com/demo/audio-player-block-card/",
			"url": "https://i.ibb.co.com/27cy54yb/card.png",
			"icon": <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 512 512">
				<path d="M96 96h256v256H96zM160 160h256v256H160z" />
			</svg>,
			"type": 'image'
		},
	]
}

export const pricingInfo = {
	logo: `https://ps.w.org/${slug}/assets/icon-128x128.png`,
	pluginId: 17222,
	planId: 28715,
	licenses: [
		1,
		3,
		null
	],
	button: {
		label: 'Buy Now ➜'
	},
	featured: {
		selected: 3,
	}
}

export const welcomeInfo = (adminUrl) => ({
	keywords: ['Audio Player', 'Gutenberg Block', 'Shortcode', 'Playlist Support', 'Audio Block'],
	keywordsLabel: 'Features',
	gettingStarted: {
		tabs: [
			{
				key: 'gutenberg',
				label: 'Gutenberg',
				icon: gutenbergTabIcon,
				steps: [
					{
						num: 1,
						title: 'Add the Audio Player Block',
						body: 'Open the block editor on any page or post. Click the <strong>+</strong> icon in the top-left corner or type <strong>/Audio Player</strong> to insert the block.',
						link: { url: `${adminUrl}post-new.php?post_type=page`, label: 'Open Editor' }
					},
					{
						num: 2,
						title: 'Add Audio File',
						body: 'Select a single audio file or choose multiple audio files from your media library to build a playlist player.'
					},
					{
						num: 3,
						title: 'Customize Styles',
						body: 'Configure player themes, colors, player UI options, volume control, and metadata settings in the block sidebar. Publish your page.'
					}
				]
			},
			{
				key: 'shortcode',
				label: 'Shortcode',
				icon: shortcodeTabIcon,
				steps: [
					{
						num: 1,
						title: 'Create a New Player',
						body: 'Navigate to <strong>Audio Player -> Add New</strong>. Give it a title and select your audio tracks/settings.',
						link: { url: `${adminUrl}post-new.php?post_type=audio_player_block`, label: 'Add New' }
					},
					{
						num: 2,
						title: 'Configure Settings',
						body: 'Set up playlist details, track title, customize colors, choose block styles, and click <strong>Publish</strong>.'
					},
					{
						num: 3,
						title: 'Copy & Paste Shortcode',
						body: 'Copy the generated shortcode (e.g. <code>[audio_player_block id="123"]</code>) from the player editor screen or list, and paste it into any post, page, or widget.'
					}
				]
			},
			{
				key: 'elementor',
				label: 'Elementor',
				icon: elementorTabIcon,
				steps: [
					{
						num: 1,
						title: 'Create a New Player',
						body: 'Go to <strong>Audio Player -> Add New</strong>. Enter a title, select your audio tracks/settings, and click <strong>Publish</strong> to generate a shortcode.',
						link: { url: `${adminUrl}post-new.php?post_type=audio_player_block`, label: 'Add New' }
					},
					{
						num: 2,
						title: 'Open Elementor Editor',
						body: 'Open the Elementor editor on any page or post. Search for the <strong>Shortcode</strong> widget and drag it to your desired layout section.'
					},
					{
						num: 3,
						title: 'Embed Shortcode',
						body: 'Paste the generated shortcode (e.g. <code>[audio_player_block id="123"]</code>) into the Shortcode widget content settings, and then update/publish the page.'
					}
				]
			}
		]
	},
	changelogs: [
		{
			version: '1.6.5 - 19 Nov, 2026',
			type: 'fix',
			list: [
				'<strong>Fix</strong> Audio Player posts now always open in the block editor, even when the Classic Editor plugin is active, so the player block and its settings load correctly.'
			]
		},
		{
			type: 'security',
			version: '1.6.3 - 22 Sep, 2026',
			list: [
				'<strong>Security</strong> Fixed a stored XSS issue where the Audio File URL could be set to a javascript:/data: link that ran in a higher-privileged user\'s browser when the download control was clicked.'
			]
		},
		{
			type: 'new',
			version: '1.6.2 - 13 July, 2026',
			list: [
				'<strong>Added</strong> Elementor getting started instructions.'
			]
		},
	],
	changelogsLimit: 3,
	changelogsReadMoreLabel: 'View More Changelogs',
	proFeatures: [
		'5 Premium Theme Customization',
		'Advanced Playlist Navigation',
		'Forward & Backward Skip Buttons',
		'Full Time Display Control',
		'Thumbnail Border & Radius Control',
		'Artist Opacity Control',
		'Auto height for all tracks',
		'Download Audio Option',
		'Complete Player UI Customization'
	]
})


// Sale page (the "Black Friday" submenu). Dates, discount and coupon come from PHP (BPMP\Deal).
export const dealPageInfo = (info) => {
	const { version, endTime = 0, discount = 0, upTo = 0, coupon = '', dashboardUrl = '' } = info;
	const { media, freemius } = dashboardInfo({ version });
	const utm = 'utm_source=admin&utm_medium=deal-page&utm_campaign=bfcm2026';

	const endDate = new Date(endTime).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });

	return {
		name: 'Audio Player Block',
		version,
		media,
		freemius,
		deal: {
			endTime,
			discount,
			upTo,
			coupon,
			label: __('Black Friday · Cyber Monday', 'audio-player-block'),
			licenses: [1, 3, null],
			featured: 3,
			hero: {
				description: __('You are on the free version. Upgrade at our lowest price of the year and unlock 5 player themes, the waveform, playback speed, audio download and more.', 'audio-player-block')
			},
			spotlight: {
				licenses: 1,
				cycle: 'lifetime',
				items: [
					{ title: __('5 Customizable Player Themes', 'audio-player-block'), description: __('Pick a ready-made look and change its colors, borders and radius', 'audio-player-block') },
					{ title: __('Audio Waveform', 'audio-player-block'), description: __('Show a waveform with your own base and light colors', 'audio-player-block') },
					{ title: __('Playback Speed', 'audio-player-block'), description: __('Let listeners play faster or slower', 'audio-player-block') },
					{ title: __('Audio Download', 'audio-player-block'), description: __('A button to download the audio file from the player', 'audio-player-block') },
					{ title: __('Autoplay Next Audio', 'audio-player-block'), description: __('Move on to the next track by itself, with Prev and Next buttons', 'audio-player-block') },
					{ title: __('Forward & Backward Buttons', 'audio-player-block'), description: __('Skip ahead or back inside a long track', 'audio-player-block') }
				]
			},
			secondaryBtn: {
				label: __('View Demos', 'audio-player-block'),
				link: `https://bplugins.com/products/${slug}/#demos`
			},
			pricingUrl: `https://bplugins.com/products/${slug}/pricing/?${utm}`,
			supportUrl: 'https://bplugins.com/support/',
			dashboardUrl,
			terms: sprintf(
				/* translators: %s: Last day of the sale. */
				__('Sale ends %s. Prices are in USD.', 'audio-player-block'),
				endDate
			)
		}
	};
};
