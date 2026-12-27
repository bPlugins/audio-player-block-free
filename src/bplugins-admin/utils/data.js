import { __ } from '@wordpress/i18n';
import { gutenbergTabIcon, shortcodeTabIcon, elementorTabIcon } from "./icons";
// The logo and banner are bundled, so the dashboard loads no images from other servers.
import logoImg from '../images/icon-128x128.png';
import bannerImg from '../images/banner-772x250.jpg';
import productImg from '../images/audio-player-block.png';

const slug = 'audio-player-block';

export const dashboardInfo = (info) => {
	const { version, deleteDataOnUninstall, uninstallNonce, adminUrl = '' } = info;

	return {
		name: 'Audio Player Block',
		displayName: 'Audio Player Block - Advanced Block for Embedding Audio Files',
		description: 'Audio Player Block for embedding a beautiful audio player on the WordPress website. It supports multiple audios as a playlist and you can select a single audio file to make a non playlist player.',
		slug,
		version,
		deleteDataOnUninstall,
		uninstallNonce,
		adminUrl,
		displayOurPlugins: true,
		media: {
			logo: logoImg,
			banner: bannerImg,
			thumbnail: productImg,
		},
		pages: {
			org: `https://wordpress.org/plugins/${slug}/`,
			landing: `https://bplugins.com/products/${slug}/`,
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

const musicIcon = <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 512 512">
	<path d="M470 64L192 128v214.3A64 64 0 1 0 224 384V197.7l214-49.3V278.3A64 64 0 1 0 470 384V64z" />
</svg>;

// Each demo opens on the demo site in a new tab, only when it is clicked.
export const demoInfo = {
	demos: [
		{ title: 'Default Player', url: 'https://bblockswp.com/demo/audio-player-block-default/', icon: musicIcon },
		{ title: 'Slider Player', url: 'https://bblockswp.com/demo/audio-player-block-slider/', icon: musicIcon },
		{ title: 'OneHaash Player (Pro)', url: 'https://bblockswp.com/demo/audio-player-block-onehash/', icon: musicIcon },
		{ title: 'Wooden Player (Pro)', url: 'https://bblockswp.com/demo/audio-player-block-wooden/', icon: musicIcon },
		{ title: 'Lite Player (Pro)', url: 'https://bblockswp.com/demo/audio-player-block-lite/', icon: musicIcon },
		{ title: 'Card Player (Pro)', url: 'https://bblockswp.com/demo/audio-player-block-card/', icon: musicIcon },
	]
}

export const pricingInfo = {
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

// Texts for the Feature Comparison tab; they name what Pro adds and lock nothing.
export const compareText = {
	hero: {
		eyebrow: __('Compare', 'audio-player-block'),
		title: __('Free vs Pro at a glance', 'audio-player-block'),
		description: __('Everything in the Free column works in this plugin. The Pro column lists what Audio Player Block Pro adds.', 'audio-player-block'),
	},
	ctaBanner: {
		title: __('Want the Pro features?', 'audio-player-block'),
		description: __('Audio Player Block Pro is a separate plugin with every feature in the Pro column, updates and priority support, with a 14-day money-back guarantee.', 'audio-player-block'),
		ctaLabel: __('See Pro plans', 'audio-player-block'),
	},
};

const freeFeatures = [
	'Play/Pause with stop other audio',
	'Default and Slider player themes',
	'Playlist with multiple audio files',
	'Prev/Next navigation',
	'Current &amp; total playback time',
	'Download the audio file from the player',
	'Title, artist, time and control colors and typography',
	'Shortcode for posts, pages and page builders',
];

const proOnlyFeatures = [
	'4 more player themes: OneHaash, Wooden, Lite and Card',
	'Autoplay the next audio',
	'Loop play for the current track',
	'Show or hide player elements',
	'Playback speed adjustment options',
	'Forward &amp; Backward buttons',
	'Control the transparency of the artist&rsquo;s name',
	'Customize track&rsquo;s thumbnail border &amp; radius',
	'Adjust height &amp; radius of the input range',
	'Border &amp; hover border for the player controls',
	'Width, radius, outline &amp; shadow of the input range thumb',
	'Base color &amp; light color of the audio waveform',
];

/**
 * Plans and prices for the Pricing and Feature Comparison pages (from api.bplugins.com/wp-json/bpl/v1/products/17222).
 * They are bundled so the pages need no request to another server. The feature lists say what each version really
 * has. Refresh the prices when they change; the checkout always shows the real price.
 */
export const productInfo = {
	id: '17222',
	plans: [
		{
			id: '28714',
			name: 'free',
			title: 'Free',
			description: null,
			features: freeFeatures.map(title => ({ title }))
		},
		{
			id: '28715',
			name: 'pro',
			title: 'Pro',
			description: null,
			pricing: [
				{ licenses: 1, lifetime: 29.99 },
				{ licenses: 3, lifetime: 79.99 },
				{ licenses: null, lifetime: 199.99 }
			],
			features: [...freeFeatures, ...proOnlyFeatures].map(title => ({ title }))
		}
	]
};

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
						body: 'Choose the Default or Slider theme and set the colors, typography and sizes in the block sidebar. Publish your page.'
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
						body: 'Copy the generated shortcode (e.g. <code>[bpmp_audio_player id="123"]</code>) from the player editor screen or list, and paste it into any post, page, or widget.'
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
						body: 'Paste the generated shortcode (e.g. <code>[bpmp_audio_player id="123"]</code>) into the Shortcode widget content settings, and then update/publish the page.'
					}
				]
			}
		]
	},
	changelogs: [
		{
			version: '1.6.8 - 27 Dec, 2026',
			type: 'fix',
			list: [
				'<strong>Security:</strong> Block settings accept only plain style values, so a block cannot style the rest of the page.',
				'<strong>Fix:</strong> The block opens in the Widgets screen and the Customizer.',
				'<strong>Tweak:</strong> The admin shows the shortcode as <code>[bpmp_audio_player]</code>. <code>[audio_player]</code> keeps working.',
				'<strong>Update:</strong> React Router 7.18.8 and Immer 11.2.26. Freemius account data is cleaned before it is saved.'
			]
		},
		{
			version: '1.6.7 - 17 Dec, 2026',
			type: 'fix',
			list: [
				'<strong>Security:</strong> Block style values and Custom CSS are checked before they are used in CSS. The shortcode shows only published Audio Player posts, and private ones only to users who can read them.',
				'<strong>Privacy:</strong> The default cover image (now made by bPlugins), the dashboard images and the opt-in screen images are bundled. The dashboard makes no request to bPlugins or Google Fonts, and demos open only when clicked.',
				'<strong>Fix:</strong> The free version has no Pro-only code: it always shows all player elements and uses its own fixed values for Pro style settings. Pro notes name what Pro adds.',
				'<strong>Fix:</strong> No JavaScript error when the time display is hidden, and the saved-URL check changes only Audio Player blocks and leaves addresses with & as they are. The Slider theme fits narrow players, the upload button icons show in the editor, and other blocks can be added to an Audio Player post.',
				'<strong>Update:</strong> Freemius Lite SDK 2.3.2 (the opt-in is asked once after a single activation), Swiper 14.5.0, React Router 7.18.7, Immer 11.2.14 and dnd-kit for the track order. Unused code and images are removed. Requires PHP 7.4.',
				'<strong>Removed:</strong> The Black Friday page and the promotion banner.'
			]
		},
		{
			version: '1.6.6 - 2 Dec, 2026',
			type: 'fix',
			list: [
				'<strong>Tweak:</strong> Black Friday sale page and promotion banner (removed in 1.6.7).'
			]
		},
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
		'4 more player themes: OneHaash, Wooden, Lite and Card',
		'Autoplay the next audio and loop the current track',
		'Show or hide player elements',
		'Playback speed and Forward & Backward buttons',
		'Thumbnail border, range and control border settings',
		'Audio waveform with your own colors'
	]
})
