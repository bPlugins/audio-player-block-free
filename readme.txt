=== Audio Player Block – Advanced Block for Embedding Audio Files  ===
Contributors: bplugins, abuhayat, freemius, shamim10
Donate link: https://www.buymeacoffee.com/abuhayat
Tags: block, audio player block, mp3 player, Gutenberg block
Requires at least: 6.5
Tested up to: 7.2
Stable tag: 1.6.8
Requires PHP: 7.4
License: GPLv3 or later
License URI: https://www.gnu.org/licenses/gpl-3.0.html

A block for embedding a beautiful audio player.

== Description ==

A block for embedding a beautiful audio player on the WordPress website. It supports multiple audios as a playlist and you can select a single audio file to make a non playlist player. 


**[Get Pro Version](https://bplugins.com/products/audio-player-block/pricing)**


= Free Features =
- **Multiple Audio Management (Add / Remove Audios)**: Easily add or remove multiple audio tracks from the player with full control over your playlist.
- **Track Details Input (Title & Artist)**: Set a custom title and artist name for each audio track to keep your content well organized.
- **Cover Image & Audio File Upload**: Upload audio files along with a cover image to create a more engaging and visually appealing audio player.
- **Default and Slider Themes**: Two player themes, each with its own look.
- **Prev/Next Navigation, Time Display and Download Button**: Move between tracks, see the current and total time, and let visitors download the audio file.
- **Player Customization (Width, Height & Styles)**: Adjust the player’s width and height, and style it with custom colors, backgrounds, hover effects, and other design settings to match your website.
- **Smart Audio Play / Pause Control**: In the Default theme, starting a player pauses the other players on the page; click again to pause the current audio.
- **Shortcode Integration**: Show a saved player anywhere with `[bpmp_audio_player id="123"]`. The older name `[audio_player id="123"]` keeps working.

= Pro Features =
Audio Player Block Pro is a separate plugin. It adds:

- **4 More Themes**: OneHaash, Wooden, Lite and Card.
- **Auto Play**: Automatically start the next song once the current one ends.
- **Loop Mode**: Loop the current track once it finishes playing.
- **Show or Hide Player Elements**: Choose which of navigation, time display, download button and range thumb are shown. The free version always shows them.
- **Custom Stop Button**: Show or hide a custom stop button.
- **Playback Speed Control**: Let listeners change the playback speed.
- **Forward & Backward Buttons**: Skip forward or back inside a track.
- **Artist Opacity**: Control the transparency of the artist's name.
- **Thumbnail Border & Radius**: Customize the border & radius of the track's thumbnail image.
- **Input Range Height & Radius**: Adjust the height & radius of the seek range slider.
- **Controls Border & Hover Border**: Customize the border & hover border of the player controls.
- **Time Display Radius**: Customize the corner radius of the time display.
- **Thumb Width, Radius, Outline & Shadow**: Style the seek range slider thumb.
- **Wave Normal & Light Color**: Set the base color & light color of the audio waveform.
- **Playlist Border & Radius**: Style the playlist shown below the Lite player.


= How to use =
- First, install the Audio Player Block plugin
- Add the Audio Player Block from the block category called "Widgets" in the Gutenberg editor.
- You can change block settings from the right-side settings sidebar.
- Enjoy!

* For installation help click on Installation Tab

== Source Code ==

The full, human-readable source code of this plugin (including the React/JavaScript that is compiled into the `build/` folder) is on GitHub: https://github.com/bPlugins/audio-player-block-free (release tag `v1.6.8`: https://github.com/bPlugins/audio-player-block-free/releases/tag/v1.6.8). You can report bugs and contribute there too.

How to build it:

1. The plugin uses the shared library bpl-tools 2.3.0 (GPL-2.0-or-later, https://github.com/bPlugins/bpl-tools/tree/v2.3.0) for its editor controls and admin dashboard. Place it in `wp-content/plugins/bpl-tools`, next to this plugin (`wp-content/plugins/audio-player-block`).
2. In the plugin folder run `npm ci`, then `npm run build`. This compiles `src/` into `build/` and makes the zip.
3. `vendor/freemius-lite` is the Freemius Lite SDK 2.3.2. Its source code, including the uncompiled opt-in screen, is on GitHub: https://github.com/bPlugins/freemius-lite-sdk/tree/v2.3.2. One file differs: `inc/FreemiusAdmin.php` cleans account data by field before it is saved (marked "bPlugins change").

== External Services ==

= Freemius and bPlugins (only after you opt in) =
After activation, the plugin asks once whether you want to share usage data. Nothing is sent unless you click "Allow & Continue". If you opt in, your name, email address, site URL and title, WordPress, PHP and plugin versions, language and the plugin's active/inactive state are sent to Freemius (wp.freemius.com, which processes the opt-in) and to bPlugins (api.bplugins.com, which forwards plugin activation and deactivation events to Freemius). The opt-in also signs the admin up for plugin update and offer emails. The site's Freemius API keys and a hashed site ID pass through api.bplugins.com, and so do permission changes made with "Opt Out". You can opt out at any time from the "Opt Out" link on the Plugins screen.
Freemius: Terms https://freemius.com/terms/ – Privacy Policy https://freemius.com/privacy/
bPlugins: Terms https://bplugins.com/terms-of-service/ – Privacy Policy https://bplugins.com/privacy-policy/

= Freemius checkout =
The "Buy Now" buttons on the dashboard Pricing and Feature Comparison tabs open the Freemius checkout (checkout.freemius.com) in a new tab, only when you click them.
Terms: https://freemius.com/terms/ – Privacy Policy: https://freemius.com/privacy/

= Live demos on the dashboard page =
The Demos tab of the admin-only dashboard links to live player demos on bblockswp.com. Nothing is loaded from the demo site inside WordPress; a demo opens in a new tab only when you click its link, and the demo site then receives your IP address and browser details. bblockswp.com is run by bPlugins.
Terms: https://bplugins.com/terms-of-service/ – Privacy Policy: https://bplugins.com/privacy-policy/

The pricing, feature-compare and "Our Plugins" screens in the dashboard are bundled with the plugin; they make no request to bPlugins. The dashboard logo and banner, the default cover photo and the opt-in screen images are local files, and no Google Fonts are loaded. Audio files and cover images load from the addresses you enter in the player.

== Third-Party Libraries ==

= Freemius Lite SDK 2.3.2 =
* **GitHub:** https://github.com/bPlugins/freemius-lite-sdk
* **License:** GPL-2.0-or-later
* **Purpose:** The optional usage-data opt-in described in "External Services".

= Other JavaScript libraries (compiled into build/) =
* **Swiper 14** (MIT, https://github.com/nolimits4web/swiper): the Slider theme.
* **React Router 7** (MIT, https://github.com/remix-run/react-router): the admin dashboard tabs.
* **Immer 11** (MIT, https://github.com/immerjs/immer): editor settings updates.
* **dnd-kit** (core 6, sortable 10, utilities 3; MIT, https://github.com/clauderic/dnd-kit): reordering audio tracks in the editor.

= Default cover photo =
* The default cover image was made by bPlugins for this plugin and is released under the same GPL license as the plugin. It is bundled in `build/images`.


= Feedback =
- Did you like this plugin? Dislike it? Do you have a feature request? [Please share your feedback with us](mailto:support@bplugins.com 'Send feedback')


### ⭐ Check out the Parent Plugin of this plugin-

🔥 **[B Blocks](https://bblockswp.com)** – Best gutenberg blocks collections for WordPress.


### ⭐ Check out our other WordPress Plugins-

🔥 **[Html5 Audio Player](https://bplugins.com/products/html5-audio-player)** – Best audio player plugin for WordPress.

🔥 **[Html5 Video Player](https://bplugins.com/products/html5-video-player)** – Best video player plugin for WordPress.

🔥 **[PDF Poster](https://bplugins.com/products/pdf-poster)** – A fully-featured PDF Viewer Plugin for WordPress.

🔥 **[Document Embedder](https://bplugins.com/products/document-embedder)** – Best WordPress Document Embedder Plugin.

🔥 **[3D Viewer](https://bplugins.com/products/3d-viewer)** – Display interactive 3D models on the webs.

🔥 **[Advanced Post Block](https://bplugins.com/products/advanced-post-block)** – Best Post Display Plugin for WordPress.


== Installation ==

= From Gutenberg Editor: =
1. Go to the WordPress Block/Gutenberg Editor
2. Search For **Audio Player**
3. Click on the **Audio Player** to add the block

= Download & Upload: =
1. Download the **Audio Player Block** plugin (*.zip file*)
2. In your admin area, go to the Plugins menu and click on **Add New**
3. Click on **Upload Plugin** and choose the **`audio-player-block.zip`** file and click on **Install Now**
4. Activate the plugin and Enjoy!

= Manually: =
1. Download and upload the **Audio Player Block** plugin to the **`/wp-content/plugins/`** directory
2. Activate the plugin through the Plugins menu in WordPress


== Frequently Asked Questions ==

= Is Audio Player Block free? =

Yes, Audio Player Block is a free Gutenberg block plugin.

= Does it work with any WordPress theme? =

Yes, it will work with any standard WordPress theme.

= Can I change block settings? =

Yes, you can change block settings from the Gutenberg block editor's right sidebar.

= How many times can I reuse a block? =

You can use unlimited times as you want.

= Where can I get support? =

You can post your questions on the [support forum here](https://wordpress.org/support/plugin/audio-player-block/)


== Screenshots ==

1. Add Block
2. General Settings
3. Style Configuration 1
4. Style Configuration 2
5. Advanced Configuration
6. Default Theme
7. Slider Theme
8. ShortCode Generator


== Changelog ==

= 1.6.8 - 27 Dec, 2026 =
* **Security:** Block settings accept only plain style values, so a block cannot style the rest of the page.
* **Fix:** The block opens in the Widgets screen and the Customizer.
* **Tweak:** The admin shows the shortcode as `[bpmp_audio_player]`. `[audio_player]` keeps working.
* **Update:** React Router 7.18.8 and Immer 11.2.26. Freemius account data is cleaned before it is saved.

= 1.6.7 - 17 Dec, 2026 =
* **Security:** Block style values and Custom CSS are checked before they are used in CSS. The shortcode shows only published Audio Player posts, and private ones only to users who can read them.
* **Privacy:** The default cover image (now made by bPlugins), the dashboard images and the opt-in screen images are bundled. The dashboard makes no request to bPlugins or Google Fonts, and demos open only when clicked.
* **Fix:** The free version has no Pro-only code: it always shows all player elements and uses its own fixed values for Pro style settings. Pro notes name what Pro adds.
* **Fix:** No JavaScript error when the time display is hidden, and the saved-URL check changes only Audio Player blocks and leaves addresses with & as they are. The Slider theme fits narrow players, the upload button icons show in the editor, and other blocks can be added to an Audio Player post.
* **Update:** Freemius Lite SDK 2.3.2 (the opt-in is asked once after a single activation), Swiper 14.5.0, React Router 7.18.7, Immer 11.2.14 and dnd-kit for the track order. Unused code and images are removed. Requires PHP 7.4.
* **Removed:** The Black Friday page and the promotion banner.

= 1.6.6 - 2 Dec, 2026 =
* **Tweak:** Black Friday sale page and promotion banner (removed in 1.6.7).

= 1.6.5 - 19 Nov, 2026 =
* **Fix:** Audio Player posts now always open in the block editor, even when the Classic Editor plugin is active, so the player block and its settings load correctly.

= 1.6.3 - 22 Sep, 2026 =
* **Security:** Fixed a stored XSS issue where the Audio File URL could be set to a `javascript:`/`data:` link that ran in a higher-privileged user's browser when the download control was clicked. Audio URLs are now validated against an allowlist of safe protocols both when saved and when rendered.

= 1.6.2 - 13 July, 2026 =
* **Added:** Elementor getting started instructions.

= 1.6.1 - 14 June, 2026 =
* **Updated:** Modernized the admin settings dashboard layout.

= 1.6.0 - 04 June, 2026 =
* **New:** Added uninstall data cleanup settings to wipe database configs and post type records on delete.
* **Improved:** Streamlined the Gutenberg editor settings; short notes now say what the Pro version adds.
* **Updated:** Redesigned the shortcode copy-to-clipboard UI column in the audio player block CPT admin table for a better user experience.
* **Updated:** Streamlined editor Settings controls for free users, focusing on Default and Slider theme controls.
* **Updated:** Removed Pro-only theme styling and assets to reduce package footprint.

= 1.5.2 - 09 April, 2026 =
* **Fixed:** Class naming conflict and namespace resolution issue in LicenseActivation.
* **Updated:** Freemius SDK update new version.

= 1.5.1 - 19 March, 2026 =
* Added auto height for all tracks (a Pro feature now)

= 1.5.0 - 16 March, 2026 =
* Updated track limit (threshold) control for playlist layouts (a Pro feature now)
* Added new 'Show Less' button and text editing option (a Pro feature now)
* Added a window that lists the Pro features

= 1.4.5 - 25 Feb, 2026 =
* Added “Help & Demos” quick access link in Plugins page.
* Fix issues in dashboard

= 1.4.4 - 24 Feb, 2026 =
* Added brand new dashboard with license activation support
* Extended Download Icon feature to all player layouts

= 1.4.3 - 04 Nov, 2025 =
* Update sdk

= 1.4.2 - 30 October, 2025 =
* Update controls in all players

= 1.4.1 - 12 October, 2025 =
* added buy now button in feature compare section

= 1.4.0 - 24 Sep, 2025 =
* added our current dashboard

= 1.3.7 - 28 July, 2025 =
* updated admin dashboard

= 1.3.6 - 13 July, 2025 =
* update premium feature

= 1.3.5 - 10 July, 2025 =
* update shortcode and clipboard

= 1.3.4 - 2 June, 2025 =
* input range and track issue solved

= 1.3.3 - 20 May, 2025 =
* Optimize dashboard layout and change cover photo some layouts

= 1.3.2 - 11 April, 2025 =
* Added loop, auto-play and custom stop button (a Pro feature now)

= 1.3.1 - 21 March, 2025 =
* Update custom dashboard styles

= 1.3.0 - 5 March, 2025 =
* Update Full Audio Panel and some styles

= 1.2.4 - 26 Feb, 2025 =
* Shortcode improvement

= 1.2.3 - 27 Jan, 2025 =
* Updated SDK version

= 1.2.2 - 26 Jan, 2025 =
* solving the problem in arrow icons

= 1.2.1 - 09 Jan, 2025 =
* Premium issue fixed

= 1.2.0 - 06 Jan, 2025 =
* Upgrade to Premium version

= 1.1.0 - 30 Sep, 2023 =
* Stop at the end of the album

= 1.0.9 =
* Fix the icon visible issue

= 1.0.8 =
* Performance Improvements

= 1.0.7 =
* Fix the play pause icon not visible on iPhone

= 1.0.6 =
* Change audio property update way.

= 1.0.5 =
* Pause other audio when playing.
* Not load scripts if block is not used

= 1.0.4 =
* Fix responsive issue
* Fix play/pause button accuracy

= 1.0.3 =
* Hours feature

= 1.0.2 =
* Add translate feature
* Insert file from URL

= 1.0.1 =
* readme updated
* fix mirror issues

= 1.0.0 =
* Initial Release