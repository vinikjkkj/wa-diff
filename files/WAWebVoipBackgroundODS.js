__d(
  "WAWebVoipBackgroundODS",
  ["WAWebODS"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      e === "list"
        ? r("WAWebODS").incr("web.call.video_effects.background_list.started")
        : r("WAWebODS").incr(
            "web.call.video_effects.background_package.started",
          );
    }
    function s(e, t, n) {
      e === "list"
        ? (r("WAWebODS").incr("web.call.video_effects.background_list.success"),
          t > 1 &&
            r("WAWebODS").incr(
              "web.call.video_effects.background_list.retry_recovered",
            ))
        : n
          ? r("WAWebODS").incr(
              "web.call.video_effects.background_package.link_refused",
            )
          : (r("WAWebODS").incr(
              "web.call.video_effects.background_package.success",
            ),
            t > 1 &&
              r("WAWebODS").incr(
                "web.call.video_effects.background_package.retry_recovered",
              ));
    }
    function u(e, t, n) {
      if (e === "list") {
        e: {
          if (t === "timeout") {
            r("WAWebODS").incr(
              "web.call.video_effects.background_list.timeout",
            );
            break e;
          }
          if (t === "http_error") {
            r("WAWebODS").incr(
              "web.call.video_effects.background_list.http_error",
            );
            break e;
          }
          if (t === "invalid_response") {
            r("WAWebODS").incr(
              "web.call.video_effects.background_list.invalid_response",
            );
            break e;
          }
          if (t === "request_error") {
            r("WAWebODS").incr(
              "web.call.video_effects.background_list.request_error",
            );
            break e;
          }
          throw Error(
            "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
              t,
          );
        }
        n &&
          r("WAWebODS").incr(
            "web.call.video_effects.background_list.exhausted",
          );
        return;
      }
      c(t, n);
    }
    function c(e, t) {
      e: {
        if (e === "timeout") {
          r("WAWebODS").incr(
            "web.call.video_effects.background_package.timeout",
          );
          break e;
        }
        if (e === "http_error") {
          r("WAWebODS").incr(
            "web.call.video_effects.background_package.http_error",
          );
          break e;
        }
        if (e === "request_error" || e === "invalid_response") {
          r("WAWebODS").incr(
            "web.call.video_effects.background_package.request_error",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
      t &&
        r("WAWebODS").incr(
          "web.call.video_effects.background_package.exhausted",
        );
    }
    function d(e) {
      e: {
        if (e === "cache_hit") {
          r("WAWebODS").incr(
            "web.call.video_effects.background_package.cache_hit",
          );
          break e;
        }
        if (e === "cache_miss") {
          r("WAWebODS").incr(
            "web.call.video_effects.background_package.cache_miss",
          );
          break e;
        }
        if (e === "not_offered") {
          r("WAWebODS").incr(
            "web.call.video_effects.background_package.not_offered",
          );
          break e;
        }
        if (e === "link_recovered") {
          r("WAWebODS").incr(
            "web.call.video_effects.background_package.link_recovered",
          );
          break e;
        }
        if (e === "extracted") {
          r("WAWebODS").incr(
            "web.call.video_effects.background_package.extracted",
          );
          break e;
        }
        if (e === "extraction_failed") {
          r("WAWebODS").incr(
            "web.call.video_effects.background_package.extraction_failed",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    ((l.logBackgroundRequestStart = e),
      (l.logBackgroundRequestResult = s),
      (l.logBackgroundRequestFailure = u),
      (l.logBackgroundPackage = d));
  },
  98,
);
