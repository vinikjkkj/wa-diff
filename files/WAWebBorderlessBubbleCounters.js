__d(
  "WAWebBorderlessBubbleCounters",
  ["WAWebODS"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      e: {
        if (e === "legacy_context") {
          r("WAWebODS").incr("web.borderless_bubbles.deny.legacy_context");
          break e;
        }
        if (e === "legacy_content") {
          r("WAWebODS").incr("web.borderless_bubbles.deny.legacy_content");
          break e;
        }
        if (e === "bot_streaming") {
          r("WAWebODS").incr("web.borderless_bubbles.deny.bot_streaming");
          break e;
        }
        if (e === "psa") {
          r("WAWebODS").incr("web.borderless_bubbles.deny.psa");
          break e;
        }
        if (e === "ctwa_context") {
          r("WAWebODS").incr("web.borderless_bubbles.deny.ctwa_context");
          break e;
        }
        if (e === "business_meta") {
          r("WAWebODS").incr("web.borderless_bubbles.deny.business_meta");
          break e;
        }
        if (e === "ephemeral_out_of_sync") {
          r("WAWebODS").incr(
            "web.borderless_bubbles.deny.ephemeral_out_of_sync",
          );
          break e;
        }
        if (e === "channel_meta") {
          r("WAWebODS").incr("web.borderless_bubbles.deny.channel_meta");
          break e;
        }
        if (e === "received_broadcast") {
          r("WAWebODS").incr("web.borderless_bubbles.deny.received_broadcast");
          break e;
        }
        if (e === "forwarded_attribution") {
          r("WAWebODS").incr(
            "web.borderless_bubbles.deny.forwarded_attribution",
          );
          break e;
        }
        if (e === "legacy_search_the_web") {
          r("WAWebODS").incr(
            "web.borderless_bubbles.deny.legacy_search_the_web",
          );
          break e;
        }
        if (e === "quote") {
          r("WAWebODS").incr("web.borderless_bubbles.deny.quote");
          break e;
        }
        if (e === "group_history") {
          r("WAWebODS").incr("web.borderless_bubbles.deny.group_history");
          break e;
        }
        if (e === "content_action_row") {
          r("WAWebODS").incr("web.borderless_bubbles.deny.content_action_row");
          break e;
        }
        if (e === "legacy_link_preview") {
          r("WAWebODS").incr("web.borderless_bubbles.deny.legacy_link_preview");
          break e;
        }
        if (e === "unbubbled_round_video") {
          r("WAWebODS").incr(
            "web.borderless_bubbles.deny.unbubbled_round_video",
          );
          break e;
        }
        if (e === "unbubbled_instant") {
          r("WAWebODS").incr("web.borderless_bubbles.deny.unbubbled_instant");
          break e;
        }
        if (e === "unbubbled_large_emoji") {
          r("WAWebODS").incr(
            "web.borderless_bubbles.deny.unbubbled_large_emoji",
          );
          break e;
        }
        if (e === "unbubbled_transparent") {
          r("WAWebODS").incr(
            "web.borderless_bubbles.deny.unbubbled_transparent",
          );
          break e;
        }
        if (e === "unbubbled_sticker_overlay") {
          r("WAWebODS").incr(
            "web.borderless_bubbles.deny.unbubbled_sticker_overlay",
          );
          break e;
        }
        if (e === "unbubbled_forwarded") {
          r("WAWebODS").incr("web.borderless_bubbles.deny.unbubbled_forwarded");
          break e;
        }
        if (e === "unsupported_content") {
          r("WAWebODS").incr("web.borderless_bubbles.deny.unsupported_content");
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function s(e) {
      e: {
        if (e === "no_timestamp") {
          r("WAWebODS").incr("web.borderless_bubbles.fallback.no_timestamp");
          break e;
        }
        if (e === "replies_label") {
          r("WAWebODS").incr("web.borderless_bubbles.fallback.replies_label");
          break e;
        }
        if (e === "legacy_author") {
          r("WAWebODS").incr("web.borderless_bubbles.fallback.legacy_author");
          break e;
        }
        if (e === "quote") {
          r("WAWebODS").incr("web.borderless_bubbles.fallback.quote");
          break e;
        }
        if (e === "quote_sender") {
          r("WAWebODS").incr("web.borderless_bubbles.fallback.quote_sender");
          break e;
        }
        if (e === "quote_mention") {
          r("WAWebODS").incr("web.borderless_bubbles.fallback.quote_mention");
          break e;
        }
        if (e === "media_no_preview") {
          r("WAWebODS").incr(
            "web.borderless_bubbles.fallback.media_no_preview",
          );
          break e;
        }
        if (e === "media_hd_pair") {
          r("WAWebODS").incr("web.borderless_bubbles.fallback.media_hd_pair");
          break e;
        }
        if (e === "media_hd_readback_failed") {
          r("WAWebODS").incr(
            "web.borderless_bubbles.fallback.media_hd_readback_failed",
          );
          break e;
        }
        if (e === "media_no_duration") {
          r("WAWebODS").incr(
            "web.borderless_bubbles.fallback.media_no_duration",
          );
          break e;
        }
        if (e === "media_not_downloaded") {
          r("WAWebODS").incr(
            "web.borderless_bubbles.fallback.media_not_downloaded",
          );
          break e;
        }
        if (e === "media_gif_provider_logo") {
          r("WAWebODS").incr(
            "web.borderless_bubbles.fallback.media_gif_provider_logo",
          );
          break e;
        }
        if (e === "media_not_ready") {
          r("WAWebODS").incr("web.borderless_bubbles.fallback.media_not_ready");
          break e;
        }
        if (e === "media_pip") {
          r("WAWebODS").incr("web.borderless_bubbles.fallback.media_pip");
          break e;
        }
        if (e === "poll_no_votes") {
          r("WAWebODS").incr("web.borderless_bubbles.fallback.poll_no_votes");
          break e;
        }
        if (e === "render_error") {
          r("WAWebODS").incr("web.borderless_bubbles.fallback.render_error");
          break e;
        }
        if (e === "routing") {
          r("WAWebODS").incr("web.borderless_bubbles.fallback.routing");
          break e;
        }
        if (e === "album_not_ready") {
          r("WAWebODS").incr("web.borderless_bubbles.fallback.album_not_ready");
          break e;
        }
        if (e === "content_action_unmappable") {
          r("WAWebODS").incr(
            "web.borderless_bubbles.fallback.content_action_unmappable",
          );
          break e;
        }
        if (e === "newsletter_actions") {
          r("WAWebODS").incr(
            "web.borderless_bubbles.fallback.newsletter_actions",
          );
          break e;
        }
        if (e === "channel_run_sender") {
          r("WAWebODS").incr(
            "web.borderless_bubbles.fallback.channel_run_sender",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    ((l.countBorderlessDeny = e), (l.countBorderlessFallback = s));
  },
  98,
);
