__d(
  "WAWebVoipWebCodecsEncoderODS",
  ["WAWebODS"],
  function (t, n, r, o, a, i, l) {
    function e(e) {
      e: {
        if (e === "dropped") {
          r("WAWebODS").incr(
            "web.call.webcodecs_encoder.realtime_latency.dropped",
          );
          break e;
        }
        if (e === "restored") {
          r("WAWebODS").incr(
            "web.call.webcodecs_encoder.realtime_latency.restored",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function s(e, t, n) {
      e: {
        if (e === "supported") {
          r("WAWebODS").incr(
            "web.call.webcodecs_encoder.encode_check.supported",
          );
          break e;
        }
        if (e === "unsupported") {
          (r("WAWebODS").incr(
            "web.call.webcodecs_encoder.encode_check.unsupported",
          ),
            n != null && u(n));
          break e;
        }
        if (e === "timeout") {
          r("WAWebODS").incr("web.call.webcodecs_encoder.encode_check.timeout");
          return;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
      t < 50
        ? r("WAWebODS").incr(
            "web.call.webcodecs_encoder.encode_check.duration.lt_50ms",
          )
        : t < 200
          ? r("WAWebODS").incr(
              "web.call.webcodecs_encoder.encode_check.duration.lt_200ms",
            )
          : t < 500
            ? r("WAWebODS").incr(
                "web.call.webcodecs_encoder.encode_check.duration.lt_500ms",
              )
            : r("WAWebODS").incr(
                "web.call.webcodecs_encoder.encode_check.duration.ge_500ms",
              );
    }
    function u(e) {
      e: {
        if (e === "encoding_error") {
          r("WAWebODS").incr(
            "web.call.webcodecs_encoder.encode_check.failure.encoding_error",
          );
          break e;
        }
        if (e === "not_supported_error") {
          r("WAWebODS").incr(
            "web.call.webcodecs_encoder.encode_check.failure.not_supported_error",
          );
          break e;
        }
        if (e === "no_output") {
          r("WAWebODS").incr(
            "web.call.webcodecs_encoder.encode_check.failure.no_output",
          );
          break e;
        }
        if (e === "other") {
          r("WAWebODS").incr(
            "web.call.webcodecs_encoder.encode_check.failure.other",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
    }
    function c(e, t) {
      e: {
        if (e === "camera") {
          r("WAWebODS").incr("web.call.webcodecs_encoder.fallback.camera");
          break e;
        }
        if (e === "screen_share") {
          r("WAWebODS").incr(
            "web.call.webcodecs_encoder.fallback.screen_share",
          );
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            e,
        );
      }
      e: {
        if (t === "NotSupportedError") {
          r("WAWebODS").incr(
            "web.call.webcodecs_encoder.fallback.not_supported_error",
          );
          break e;
        }
        if (t === "TypeError") {
          r("WAWebODS").incr("web.call.webcodecs_encoder.fallback.type_error");
          break e;
        }
        if (t === "EncodingError") {
          r("WAWebODS").incr(
            "web.call.webcodecs_encoder.fallback.encoding_error",
          );
          break e;
        }
        if (t === "OperationError") {
          r("WAWebODS").incr(
            "web.call.webcodecs_encoder.fallback.operation_error",
          );
          break e;
        }
        if (t === "stall") {
          r("WAWebODS").incr("web.call.webcodecs_encoder.fallback.stall");
          break e;
        }
        if (t === "other") {
          r("WAWebODS").incr("web.call.webcodecs_encoder.fallback.other_error");
          break e;
        }
        throw Error(
          "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
            t,
        );
      }
    }
    ((l.logWebCodecsEncoderRealtimeLatencyChange = e),
      (l.logWebCodecsEncoderEncodeCheck = s),
      (l.logWebCodecsEncoderFallback = c));
  },
  98,
);
