__d(
  "WAWebVoipWebCodecsDecoderFallback",
  [
    "WAWebVoipQplTimestamp",
    "WAWebVoipVideoRendererLogging",
    "WAWebVoipWebCodecsDecoderFallbackPolicy",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u = "voip: WAWebVoipWebCodecsDecoderFallback: ",
      c = 3e3,
      d = (function () {
        function t(e, t) {
          ((this.$3 = !1),
            (this.$6 = null),
            (this.$4 = null),
            (this.$5 = 0),
            (this.$7 = !1),
            (this.$8 = null),
            (this.$10 = !1),
            (this.$1 = e),
            (this.$2 = t));
        }
        var n = t.prototype;
        return (
          (n.handleFailure = function (n) {
            var t;
            if (this.$3) return !1;
            var r = o(
              "WAWebVoipWebCodecsDecoderFallbackPolicy",
            ).decideDecoderFailureAction(n, {
              msSinceRetry: Date.now() - ((t = this.$4) != null ? t : -1 / 0),
              reclaims: this.$5,
            });
            if (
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
              r !== "recreate_uncounted")
            ) {
              var a;
              (a = this.$6) != null ||
                (this.$6 = o("WAWebVoipQplTimestamp").getQplTimestamp());
            }
            e: {
              if (r === "recreate_uncounted") {
                (this.$5++, (this.$7 = !0));
                break e;
              }
              if (r === "retry") {
                ((this.$4 = Date.now()),
                  this.$1.retryDecoderAfterCooldown(),
                  n === "stall" && this.$2({ type: "stall_retried" }));
                break e;
              }
              if (r === "fallback") {
                var i;
                ((this.$8 = Date.now()),
                  this.$2({
                    error: n,
                    failedAt:
                      (i = this.$6) != null
                        ? i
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
          (n.onDecodedFrame = function () {
            ((this.$6 = null), (this.$5 = 0));
          }),
          (n.takeDecoderAction = function () {
            var e = this.$8;
            return e != null
              ? Date.now() - e < c
                ? "Awaiting the OpenH264 decoder"
                : (this.$9(), null)
              : this.$7
                ? ((this.$7 = !1),
                  this.$1.replaceDecoder(),
                  "Decoder reclaimed, requesting key frame")
                : null;
          }),
          (n.onSwitchFailed = function () {
            this.$8 != null && this.$9();
          }),
          (n.onSoftwareFrame = function () {
            this.$10 ||
              ((this.$10 = !0), this.$2({ type: "software_frame_rendered" }));
          }),
          (n.reset = function () {
            ((this.$3 = !1),
              (this.$6 = null),
              (this.$4 = null),
              (this.$5 = 0),
              (this.$7 = !1),
              (this.$8 = null),
              (this.$10 = !1));
          }),
          (n.$9 = function () {
            (o("WAWebVoipVideoRendererLogging").WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  "the OpenH264 decoder did not take over, resuming decoder recovery",
                ])),
              u,
            ),
              (this.$3 = !0),
              (this.$8 = null),
              this.$1.resumeDecoderRecovery());
          }),
          t
        );
      })();
    l.WebCodecsDecoderFallback = d;
  },
  98,
);
