<?php
// Excerpt from inc/analytics.php (wltziff.nl theme). The view counter on My story: one number and nothing about who
// opened it (no cookie, no address, no time). Bots are skipped, and the +1 happens in one SQL statement so two
// visits at the same moment both count.

/* My story: how often it was opened. One number, nothing about who: no cookie, no address, no time. */
add_action('rest_api_init', function () {
    register_rest_route('wlt/v1', '/story', array('methods' => 'POST', 'permission_callback' => '__return_true', 'callback' => function (WP_REST_Request $request) {
        global $wpdb;
        $ua = (string) $request->get_header('user_agent');
        if ($ua !== '' && !preg_match('/bot|crawl|spider|slurp|headless|lighthouse|preview/i', $ua) && $request->get_param('new')) {
            add_option('wlt_story_seen', 0, '', false);
            $wpdb->query("UPDATE {$wpdb->options} SET option_value = option_value + 1 WHERE option_name = 'wlt_story_seen'"); // in one step, so two at once both count
            wp_cache_delete('wlt_story_seen', 'options');
        }
        return array('seen' => (int) get_option('wlt_story_seen', 0));
    }));
});
/** [wlt_my_visits]: shows visitors their own number, to copy into an email or to delete their visits right away (consent.js). */
