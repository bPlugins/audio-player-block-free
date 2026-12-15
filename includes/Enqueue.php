<?php

namespace BPMP;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Enqueue {
    function __construct() {
        add_action('admin_enqueue_scripts', [$this, 'bpmp_admin_enqueue_script']);
    }

    function bpmp_admin_enqueue_script($screen){
        global $typenow;

        if ('audio_player_block' === $typenow) {
            wp_enqueue_script( 'audio-player-block-admin-post', BPMP_DIR_URL . 'build/admin-post.js', [ 'wp-i18n' ], BPMP_VERSION, true );
            wp_set_script_translations( 'audio-player-block-admin-post', 'audio-player-block', BPMP_DIR_PATH . 'languages' );
            wp_enqueue_style( 'audio-player-block-admin-post', BPMP_DIR_URL . 'build/admin-post.css', [], BPMP_VERSION );

            if ($screen === "audio_player_block_page_bpmp_demo_page") {
                $asset = include BPMP_DIR_PATH . 'build/admin-dashboard.asset.php';
                wp_enqueue_script( 'audio-player-block-admin-dashboard', BPMP_DIR_URL . 'build/admin-dashboard.js', array_merge( $asset['dependencies'], [ 'wp-util' ] ), BPMP_VERSION, true );
                wp_set_script_translations( 'audio-player-block-admin-dashboard', 'audio-player-block', BPMP_DIR_PATH . 'languages' );
                wp_enqueue_style( 'audio-player-block-admin-dashboard', BPMP_DIR_URL . 'build/admin-dashboard.css', [], BPMP_VERSION );
            }
        }
    }
}