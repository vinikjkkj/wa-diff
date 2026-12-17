__d(
  "WAWebVoipBackgroundPickODS",
  ["WAWebODS"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      e: {
        var t = e;
        if (t === "started") {
          r("WAWebODS").incr("web.call.video_effects.background_pick.started");
          break e;
        }
        if (t === "loaded") {
          r("WAWebODS").incr("web.call.video_effects.background_pick.loaded");
          break e;
        }
        if (t === "applied") {
          r("WAWebODS").incr("web.call.video_effects.background_pick.applied");
          break e;
        }
        if (t === "unchanged") {
          r("WAWebODS").incr(
            "web.call.video_effects.background_pick.unchanged",
          );
          break e;
        }
        if (t === "superseded") {
          r("WAWebODS").incr(
            "web.call.video_effects.background_pick.superseded",
          );
          break e;
        }
        if (t === "unconfirmed") {
          r("WAWebODS").incr(
            "web.call.video_effects.background_pick.unconfirmed",
          );
          break e;
        }
        if (t === "stopped") {
          r("WAWebODS").incr("web.call.video_effects.background_pick.stopped");
          break e;
        }
        {
          var n = t;
          (r("WAWebODS").incr("web.call.video_effects.background_pick.failed"),
            s(n));
          break e;
        }
      }
    }
    function s(e) {
      e: {
        if (e === "load_failed") {
          r("WAWebODS").incr(
            "web.call.video_effects.background_pick.failed.load",
          );
          break e;
        }
        if (e === "image_load_failed") {
          r("WAWebODS").incr(
            "web.call.video_effects.background_pick.failed.reload",
          );
          break e;
        }
        if (e === "decode_failed") {
          r("WAWebODS").incr(
            "web.call.video_effects.background_pick.failed.decode",
          );
          break e;
        }
        if (e === "post_failed") {
          r("WAWebODS").incr(
            "web.call.video_effects.background_pick.failed.post",
          );
          break e;
        }
        if (e === "compositor_failed") {
          r("WAWebODS").incr(
            "web.call.video_effects.background_pick.failed.compositor",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function u(e) {
      e < 100
        ? r("WAWebODS").incr(
            "web.call.video_effects.background_pick_latency.under_100ms",
          )
        : e < 500
          ? r("WAWebODS").incr(
              "web.call.video_effects.background_pick_latency.100_to_500ms",
            )
          : e < 1e3
            ? r("WAWebODS").incr(
                "web.call.video_effects.background_pick_latency.500ms_to_1s",
              )
            : e < 3e3
              ? r("WAWebODS").incr(
                  "web.call.video_effects.background_pick_latency.1_to_3s",
                )
              : e < 1e4
                ? r("WAWebODS").incr(
                    "web.call.video_effects.background_pick_latency.3_to_10s",
                  )
                : r("WAWebODS").incr(
                    "web.call.video_effects.background_pick_latency.at_least_10s",
                  );
    }
    ((l.logBackgroundPick = e), (l.logBackgroundPickLatency = u));
  },
  98,
);
