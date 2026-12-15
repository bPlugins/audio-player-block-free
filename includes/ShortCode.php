<?php

namespace BPMP;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

class Shortcode {
    function __construct() {
        add_shortcode( 'bpmp_audio_player', [ $this, 'bpmp_audio_player_block_shortcode' ] );

        // The old name keeps working for existing content. It is registered only when no other plugin uses it.
        if ( ! shortcode_exists( 'audio_player' ) ) {
            add_shortcode( 'audio_player', [ $this, 'bpmp_audio_player_block_shortcode' ] );
        }
    }

    function bpmp_audio_player_block_shortcode( $atts ) {
        $atts    = shortcode_atts( [ 'id' => 0 ], $atts );
        $post_id = absint( $atts['id'] );

        if ( ! $post_id ) {
            return esc_html__( 'Error: Missing Audio Player ID.', 'audio-player-block' );
        }

        $post = get_post( $post_id );

        // Only Audio Player posts can be shown, not any other post.
        if ( ! $post || 'audio_player_block' !== $post->post_type ) {
            return '';
        }

        if ( post_password_required( $post ) ) {
            return get_the_password_form( $post );
        }

        switch ( $post->post_status ) {
            case 'publish':
                return $this->displayContent( $post );

            case 'private':
                if ( current_user_can( 'read_post', $post_id ) ) {
                    return $this->displayContent( $post );
                }
                return '';

            case 'draft':
            case 'pending':
            case 'future':
                if ( current_user_can( 'edit_post', $post_id ) ) {
                    return $this->displayContent( $post );
                }
                return '';

            default:
                return '';
        }
    }

    // Renders the first Audio Player block of the post. Other blocks in the post are not shown.
    function displayContent( $post ) {
        foreach ( parse_blocks( $post->post_content ) as $block ) {
            if ( 'bpmp/mp3-player' === ( $block['blockName'] ?? '' ) ) {
                return render_block( $block );
            }
        }
        return '';
    }
}
