<?php

namespace BPMP;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Init {
    function __construct() {
        add_action( 'init', [ $this, 'onInit' ] );
        add_filter( 'content_save_pre', [ $this, 'sanitizeAudioUrlsInContent' ] );
        add_filter( 'render_block', [ $this, 'sanitizeRenderedBlockContent' ], 10, 2 );

        // The player CPT only works in the block editor (its content is a locked
        // block template). Plugins like Classic Editor hook these filters at
        // priority 100, so force the block editor for this CPT after them.
        add_filter( 'use_block_editor_for_post_type', [ $this, 'forceBlockEditorForPostType' ], 9999, 2 );
        add_filter( 'use_block_editor_for_post', [ $this, 'forceBlockEditorForPost' ], 9999, 2 );
    }

    public function forceBlockEditorForPostType( $use_block_editor, $post_type ) {
        return 'audio_player_block' === $post_type ? true : $use_block_editor;
    }

    public function forceBlockEditorForPost( $use_block_editor, $post ) {
        return ( $post && 'audio_player_block' === get_post_type( $post ) ) ? true : $use_block_editor;
    }

    public function sanitizeAudioUrlsInContent( $content ) {
        if ( empty( $content ) || ! is_string( $content ) || false === strpos( $content, 'wp:bpmp/mp3-player' ) ) {
            return $content;
        }

        // content_save_pre receives slashed content (quotes are escaped as \"),
        // so unslash before matching and re-slash the result before returning it -
        // otherwise the "url" pattern never lines up and nothing gets replaced.
        // Only the attributes of this plugin's Audio Player blocks are checked; other blocks are left as they are.
        $sanitized = preg_replace_callback(
            '/<!--\s+wp:bpmp\/mp3-player\s+(\{.*?\})\s+\/?-->/s',
            function( $block ) {
                $attributes = preg_replace_callback(
                    '/"url"\s*:\s*"([^"]+)"/i',
                    function( $matches ) {
                        // The value is JSON text ("&" is stored as \u0026), so decode it before checking the scheme.
                        $url = json_decode( '"' . $matches[1] . '"' );
                        if ( ! is_string( $url ) ) {
                            return $matches[0];
                        }
                        // Browsers strip tab/newline/CR from anywhere in a URL before parsing
                        // its scheme, so check the cleaned value, not just the literal string.
                        if ( preg_match( '/^(javascript|data|vbscript):/i', trim( str_replace( array( "\t", "\n", "\r" ), '', $url ) ) ) ) {
                            return '"url":""';
                        }
                        // Any other address is saved exactly as it was typed (query strings with & stay intact).
                        return $matches[0];
                    },
                    $block[1]
                );
                return str_replace( $block[1], $attributes, $block[0] );
            },
            wp_unslash( $content )
        );

        return wp_slash( $sanitized );
    }

    public function sanitizeRenderedBlockContent( $block_content, $block ) {
        // Only this plugin's Audio Player block; other blocks are left as they are.
        if ( empty( $block_content ) || ! is_string( $block_content ) || ( $block['blockName'] ?? '' ) !== 'bpmp/mp3-player' ) {
            return $block_content;
        }

        return preg_replace_callback(
            '/href\s*=\s*(["\'])(.*?)\1/i',
            function( $matches ) {
                $quote = $matches[1];
                $url   = trim( str_replace( array( "\t", "\n", "\r" ), '', $matches[2] ) );
                if ( preg_match( '/^(javascript|data|vbscript):/i', $url ) ) {
                    // Drop the href entirely rather than pointing it at '#', so an
                    // <a download> with no safe URL is inert instead of prompting
                    // the browser to "download" the current page.
                    return '';
                }
                return $matches[0];
            },
            $block_content
        );
    }

    function onInit(){
        $block = register_block_type(BPMP_DIR_PATH . '/build');

        // The block settings link to the plugin's own pricing page. WordPress makes the URL, so it also
        // works when WordPress is installed in a sub-folder.
        if ($block && ! empty($block->editor_script_handles[0])) {
            wp_add_inline_script(
                $block->editor_script_handles[0],
                'window.bpmpEditorData = ' . wp_json_encode([
                    'pricingUrl' => admin_url('edit.php?post_type=audio_player_block&page=bpmp_demo_page#/pricing'),
                ]) . ';',
                'before'
            );
        }

        register_post_type('audio_player_block', [
            'label' => __( 'Audio Player', 'audio-player-block' ),
            'labels' => [
                'add_new' => _x( 'Add New', 'audio_player_block', 'audio-player-block' ),
                'add_new_item' => __( 'Add New Player', 'audio-player-block' ),
                'edit_item' => __( 'Edit Player', 'audio-player-block' ),
                'not_found' => __( 'There was no player please add one', 'audio-player-block' ),
                'item_published' => __( 'Audio Player published.', 'audio-player-block' ),
                'item_updated' => __( 'Audio Player updated.', 'audio-player-block' ),
            ],
            'show_in_rest' => true,
            'public' => true,
            'publicly_queryable' => false,
            'menu_icon' => 'dashicons-format-audio',
            'template' => [['bpmp/mp3-player']],
        ]);
    }

}