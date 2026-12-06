__d(
  "WAWebVoipWebCodecsDecoderODS",
  ["WAWebODS"],
  function (t, n, r, o, a, i, l) {
    "use strict";
    function e(e) {
      r("WAWebODS").incr("web.call.webcodecs_decoder.fallback");
      e: {
        if (e === "NotSupportedError") {
          r("WAWebODS").incr(
            "web.call.webcodecs_decoder.fallback.not_supported_error",
          );
          break e;
        }
        if (e === "TypeError") {
          r("WAWebODS").incr("web.call.webcodecs_decoder.fallback.type_error");
          break e;
        }
        if (e === "EncodingError") {
          r("WAWebODS").incr(
            "web.call.webcodecs_decoder.fallback.encoding_error",
          );
          break e;
        }
        if (e === "OperationError") {
          r("WAWebODS").incr(
            "web.call.webcodecs_decoder.fallback.operation_error",
          );
          break e;
        }
        if (e === "stall") {
          r("WAWebODS").incr("web.call.webcodecs_decoder.fallback.stall");
          break e;
        }
        if (e === "other") {
          r("WAWebODS").incr("web.call.webcodecs_decoder.fallback.other_error");
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function s() {
      r("WAWebODS").incr("web.call.webcodecs_decoder.retry.stall");
    }
    ((l.logWebCodecsDecoderFallback = e),
      (l.logWebCodecsDecoderStallRetry = s));
  },
  98,
);
