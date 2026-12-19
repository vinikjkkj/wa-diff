__d(
  "WAWebVoipWebCodecsDecoderFallback",
  [
    "WAWebVoipQplTimestamp",
    "WAWebVoipSoftwareVideoCodecRequest",
    "WAWebVoipVideoRendererLogging",
    "WAWebVoipWebCodecsDecoderFallbackPolicy",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = "voip: WAWebVoipWebCodecsDecoderFallback: ",
      c = 3e3,
      d = 2e3,
      m = (function () {
        function t(e, t) {
          ((this.$5 = !1),
            (this.$13 = null),
            (this.$12 = null),
            (this.$6 = null),
            (this.$4 = 0),
            (this.$7 = 0),
            (this.$9 = !1),
            (this.$10 = null),
            (this.$11 = !1),
            (this.$3 = null),
            (this.$16 = !1),
            (this.$1 = e),
            (this.$2 = t));
        }
        var n = t.prototype;
        return (
          (n.handleFailure = function (n) {
            var t;
            if (((this.$3 = null), (this.$4 = 0), this.$5)) return !1;
            var r = o(
              "WAWebVoipWebCodecsDecoderFallbackPolicy",
            ).decideDecoderFailureAction(n, {
              msSinceRetry: Date.now() - ((t = this.$6) != null ? t : -1 / 0),
              reclaims: this.$7,
            });
            (o("WAWebVoipVideoRendererLogging").ERROR(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  "H264 decoder failed with ",
                  ": ",
                  "",
                ])),
              u,
              n,
              r,
            ),
              r !== "recreate_uncounted" && this.$8(n));
            e: {
              if (r === "recreate_uncounted") {
                (this.$7++, (this.$9 = !0));
                break e;
              }
              if (r === "retry") {
                var a = Date.now();
                ((this.$6 = a),
                  this.$1.retryDecoderAfterCooldown(),
                  n === "stall" &&
                    ((this.$4 =
                      a +
                      o("WAWebVoipWebCodecsDecoderFallbackPolicy")
                        .RETRY_WINDOW_MS),
                    this.$2({ type: "stall_retried" })));
                break e;
              }
              if (r === "fallback") {
                var i, l;
                ((this.$10 = Date.now()),
                  (this.$11 = !0),
                  this.$2({
                    error: (i = this.$12) != null ? i : n,
                    failedAt:
                      (l = this.$13) != null
                        ? l
                        : o("WAWebVoipQplTimestamp").getQplTimestamp(),
                    type: "requested",
                  }));
                break e;
              }
              throw Error(
                "Match: No case succesfully matched. Make exhaustive or add a wildcard case using '_'. Argument: " +
                  r,
              );
            }
            return !0;
          }),
          (n.isRetryingStall = function () {
            return Date.now() < this.$4;
          }),
          (n.onDecodedFrame = function () {
            ((this.$4 = 0),
              (this.$13 = null),
              (this.$12 = null),
              (this.$7 = 0),
              this.$11 && this.$14());
          }),
          (n.takeDecoderAction = function () {
            var e = this.$10;
            return e != null
              ? Date.now() - e < c
                ? "Awaiting the OpenH264 decoder"
                : (this.$15(), null)
              : this.$9
                ? ((this.$9 = !1),
                  this.$1.replaceDecoder(),
                  "Decoder reclaimed, requesting key frame")
                : null;
          }),
          (n.onSwitchFailed = function () {
            ((this.$11 = !1), (this.$3 = null), this.$10 != null && this.$15());
          }),
          (n.onSoftwareFrame = function () {
            this.$16 ||
              ((this.$16 = !0), this.$2({ type: "software_frame_rendered" }));
          }),
          (n.reset = function () {
            (this.$17(),
              (this.$5 = !1),
              (this.$13 = null),
              (this.$12 = null),
              (this.$6 = null),
              (this.$4 = 0),
              (this.$7 = 0),
              (this.$9 = !1),
              (this.$10 = null),
              (this.$16 = !1));
          }),
          (n.dispose = function () {
            this.$17();
          }),
          (n.$14 = function () {
            var e,
              t = Date.now(),
              n = (e = this.$3) != null ? e : t;
            ((this.$3 = n), t - n >= d && this.$17());
          }),
          (n.$17 = function () {
            ((this.$3 = null),
              this.$11 && ((this.$11 = !1), this.$2({ type: "released" })));
          }),
          (n.$8 = function (t) {
            var e;
            ((e = this.$13) != null ||
              (this.$13 = o("WAWebVoipQplTimestamp").getQplTimestamp()),
              o("WAWebVoipSoftwareVideoCodecRequest").isSoftVideoCodecFailure(
                t,
              ) || (this.$12 = t));
          }),
          (n.$15 = function () {
            (o("WAWebVoipVideoRendererLogging").WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  "the OpenH264 decoder did not take over, resuming decoder recovery",
                ])),
              u,
            ),
              (this.$5 = !0),
              (this.$10 = null),
              this.$1.resumeDecoderRecovery());
          }),
          t
        );
      })();
    l.WebCodecsDecoderFallback = m;
  },
  98,
);
