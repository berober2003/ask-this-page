<?php
/**
 * Plugin Name: Ask This Page
 * Description: Adds "Summarize it" and "Apply it to me" AI links to single posts, plus a markdown twin at ?format=md.
 * Version: 0.1.0
 * License: MIT
 *
 * Drop this file in wp-content/mu-plugins/ and copy ask-this-page.js next to it
 * (wp-content/mu-plugins/ask-this-page/ask-this-page.js). Or paste the functions into
 * your child theme's functions.php and change the script URL.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// 1. Markdown twin: https://example.com/my-post/?format=md
add_filter( 'query_vars', function ( $vars ) {
	$vars[] = 'format';
	return $vars;
} );

function atp_plain_summary( $post ) {
	$text = has_excerpt( $post ) ? get_the_excerpt( $post ) : wp_trim_words( wp_strip_all_tags( strip_shortcodes( $post->post_content ) ), 30, '...' );
	return trim( wp_strip_all_tags( $text ) );
}

add_action( 'template_redirect', function () {
	if ( ! is_singular( 'post' ) || get_query_var( 'format' ) !== 'md' ) {
		return;
	}
	$post = get_queried_object();
	// Same rule as the page: no export for drafts, private posts or password-protected posts.
	if ( ! $post || 'publish' !== $post->post_status || post_password_required( $post ) ) {
		status_header( 404 );
		exit;
	}
	// Crude HTML to text. For real markdown, run the content through a converter such as
	// league/html-to-markdown and keep this as the fallback.
	$body = apply_filters( 'the_content', $post->post_content );
	$body = preg_replace( '#<h([1-6])[^>]*>(.*?)</h\1>#is', "\n\n" . '$2' . "\n\n", $body );
	$body = preg_replace( '#</p>#i', "\n\n", $body );
	$body = html_entity_decode( wp_strip_all_tags( $body ), ENT_QUOTES, 'UTF-8' );
	$body = trim( preg_replace( "/\n{3,}/", "\n\n", $body ) );

	nocache_headers();
	header( 'Content-Type: text/markdown; charset=utf-8' );
	echo '# ' . html_entity_decode( get_the_title( $post ), ENT_QUOTES, 'UTF-8' ) . "\n\n";
	echo '> ' . atp_plain_summary( $post ) . "\n\n";
	echo '_' . get_the_author_meta( 'display_name', $post->post_author ) . ' · ' . get_the_date( 'Y-m-d', $post ) . ' · ' . get_permalink( $post ) . "_\n\n---\n\n";
	echo $body . "\n";
	exit;
} );

// 2. The buttons: script plus a config block built from the post.
add_action( 'wp_enqueue_scripts', function () {
	if ( is_singular( 'post' ) ) {
		wp_enqueue_script( 'ask-this-page', plugins_url( 'ask-this-page/ask-this-page.js', __FILE__ ), array(), '0.1.0', array( 'in_footer' => true, 'strategy' => 'defer' ) );
	}
} );

add_filter( 'the_content', function ( $content ) {
	if ( ! is_singular( 'post' ) || ! in_the_loop() || ! is_main_query() ) {
		return $content;
	}
	$post   = get_post();
	$config = array(
		'title'       => html_entity_decode( get_the_title( $post ), ENT_QUOTES, 'UTF-8' ),
		'summary'     => atp_plain_summary( $post ),
		'author'      => get_the_author_meta( 'display_name', $post->post_author ),
		'markdownUrl' => add_query_arg( 'format', 'md', get_permalink( $post ) ),
		'pageUrl'     => get_permalink( $post ),
		'prompts'     => array( array( 'id' => 'summarize' ), array( 'id' => 'apply' ) ),
	);
	// JSON_HEX_TAG keeps a "</script>" inside a title from closing the tag early.
	$block = '<div class="ask-this-page"><script type="application/json" data-ask-this-page data-target=".ask-this-page">'
		. wp_json_encode( $config, JSON_HEX_TAG | JSON_HEX_AMP | JSON_UNESCAPED_SLASHES )
		. '</script></div>';
	return $block . $content;
} );
