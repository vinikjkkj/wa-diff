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
          ((this.$4 = !1),
            (this.$12 = null),
            (this.$11 = null),
            (this.$5 = null),
            (this.$6 = 0),
            (this.$8 = !1),
            (this.$9 = null),
            (this.$10 = !1),
            (this.$3 = null),
            (this.$15 = !1),
            (this.$1 = e),
            (this.$2 = t));
        }
        var n = t.prototype;
        return (
          (n.handleFailure = function (n) {
            var t;
            if (((this.$3 = null), this.$4)) return !1;
            var r = o(
              "WAWebVoipWebCodecsDecoderFallbackPolicy",
            ).decideDecoderFailureAction(n, {
              msSinceRetry: Date.now() - ((t = this.$5) != null ? t : -1 / 0),
              reclaims: this.$6,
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
              r !== "recreate_uncounted" && this.$7(n));
            e: {
              if (r === "recreate_uncounted") {
                (this.$6++, (this.$8 = !0));
                break e;
              }
              if (r === "retry") {
                ((this.$5 = Date.now()),
                  this.$1.retryDecoderAfterCooldown(),
                  n === "stall" && this.$2({ type: "stall_retried" }));
                break e;
              }
              if (r === "fallback") {
                var a, i;
                ((this.$9 = Date.now()),
                  (this.$10 = !0),
                  this.$2({
                    error: (a = this.$11) != null ? a : n,
                    failedAt:
                      (i = this.$12) != null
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
            ((this.$12 = null),
              (this.$11 = null),
              (this.$6 = 0),
              this.$10 && this.$13());
          }),
          (n.takeDecoderAction = function () {
            var e = this.$9;
            return e != null
              ? Date.now() - e < c
                ? "Awaiting the OpenH264 decoder"
                : (this.$14(), null)
              : this.$8
                ? ((this.$8 = !1),
                  this.$1.replaceDecoder(),
                  "Decoder reclaimed, requesting key frame")
                : null;
          }),
          (n.onSwitchFailed = function () {
            ((this.$10 = !1), (this.$3 = null), this.$9 != null && this.$14());
          }),
          (n.onSoftwareFrame = function () {
            this.$15 ||
              ((this.$15 = !0), this.$2({ type: "software_frame_rendered" }));
          }),
          (n.reset = function () {
            (this.$16(),
              (this.$4 = !1),
              (this.$12 = null),
              (this.$11 = null),
              (this.$5 = null),
              (this.$6 = 0),
              (this.$8 = !1),
              (this.$9 = null),
              (this.$15 = !1));
          }),
          (n.dispose = function () {
            this.$16();
          }),
          (n.$13 = function () {
            var e,
              t = Date.now(),
              n = (e = this.$3) != null ? e : t;
            ((this.$3 = n), t - n >= d && this.$16());
          }),
          (n.$16 = function () {
            ((this.$3 = null),
              this.$10 && ((this.$10 = !1), this.$2({ type: "released" })));
          }),
          (n.$7 = function (t) {
            var e;
            ((e = this.$12) != null ||
              (this.$12 = o("WAWebVoipQplTimestamp").getQplTimestamp()),
              o("WAWebVoipSoftwareVideoCodecRequest").isSoftVideoCodecFailure(
                t,
              ) || (this.$11 = t));
          }),
          (n.$14 = function () {
            (o("WAWebVoipVideoRendererLogging").WARN(
              s ||
                (s = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  "the OpenH264 decoder did not take over, resuming decoder recovery",
                ])),
              u,
            ),
              (this.$4 = !0),
              (this.$9 = null),
              this.$1.resumeDecoderRecovery());
          }),
          t
        );
      })();
    l.WebCodecsDecoderFallback = m;
  },
  98,
);
