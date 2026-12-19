__d(
  "WAWebVoipVideoWebCodecsRenderer",
  [
    "WAWebVoipAv1DecodeProbe",
    "WAWebVoipH264DecodeProbe",
    "WAWebVoipMediaEnums",
    "WAWebVoipVideoFrameCtor",
    "WAWebVoipVideoRasterRenderer",
    "WAWebVoipVideoRendererLogging",
    "WAWebVoipWebCodecsEncoderState",
    "err",
  ],
  function (t, n, r, o, a, i, l) {
    "use strict";
    var e,
      s,
      u,
      c,
      d,
      m,
      p,
      _,
      f,
      g,
      h,
      y,
      C,
      b,
      v,
      S = (function (e) {
        function t() {
          return e.apply(this, arguments) || this;
        }
        return (babelHelpers.inheritsLoose(t, e), t);
      })(babelHelpers.wrapNativeSuper(Error)),
      R = null;
    function L(e) {
      R = e;
    }
    var E = "voip: WAWebVoipVideoWebCodecsRenderer: ",
      k = 5,
      I = 500,
      T = { minFrames: 30, minMs: 2e3 },
      D = { minFrames: 15, minMs: 1e3 },
      x = 1e3,
      $ = 5e3,
      P = 320,
      N = 240,
      M = 2e3,
      w = 1e4;
    function A(e) {
      return e === o("WAWebVoipMediaEnums").WAWebVoipVideoFormat.H264
        ? o("WAWebVoipWebCodecsEncoderState").WEBCODECS_H264_CODEC
        : e === o("WAWebVoipMediaEnums").WAWebVoipVideoFormat.AV1
          ? o("WAWebVoipAv1DecodeProbe").WEBCODECS_AV1_DECODER_CODEC
          : null;
    }
    function F(e) {
      return { codec: e, optimizeForLatency: !0 };
    }
    function O(e) {
      return e === o("WAWebVoipMediaEnums").WAWebVoipVideoFormat.AV1
        ? "AV1"
        : "H264";
    }
    function B(e) {
      return { finalResult: Promise.resolve(e), result: e };
    }
    var W = (function (t) {
      function n(e, n) {
        var r;
        return (
          (r = t.call(this, e) || this),
          (r.$WAWebVoipVideoWebCodecsRenderer$p_14 = o(
            "WAWebVoipMediaEnums",
          ).WAWebVoipVideoFormat.H264),
          (r.$WAWebVoipVideoWebCodecsRenderer$p_12 = new Map()),
          (r.$WAWebVoipVideoWebCodecsRenderer$p_5 = 0),
          (r.$WAWebVoipVideoWebCodecsRenderer$p_13 = 0),
          (r.$WAWebVoipVideoWebCodecsRenderer$p_7 = 0),
          (r.$WAWebVoipVideoWebCodecsRenderer$p_30 = 0),
          (r.$WAWebVoipVideoWebCodecsRenderer$p_32 = T),
          (r.$WAWebVoipVideoWebCodecsRenderer$p_31 = null),
          (r.$WAWebVoipVideoWebCodecsRenderer$p_18 = 0),
          (r.$WAWebVoipVideoWebCodecsRenderer$p_8 = 0),
          (r.$WAWebVoipVideoWebCodecsRenderer$p_9 = 0),
          (r.$WAWebVoipVideoWebCodecsRenderer$p_10 = 0),
          (r.$WAWebVoipVideoWebCodecsRenderer$p_19 = 0),
          (r.$WAWebVoipVideoWebCodecsRenderer$p_6 = null),
          (r.$WAWebVoipVideoWebCodecsRenderer$p_1 =
            n != null ? n : VideoDecoder),
          (r.$WAWebVoipVideoWebCodecsRenderer$p_2 = 0),
          (r.$WAWebVoipVideoWebCodecsRenderer$p_3 =
            r.$WAWebVoipVideoWebCodecsRenderer$p_4()),
          r
        );
      }
      babelHelpers.inheritsLoose(n, t);
      var a = n.prototype;
      return (
        (a.$WAWebVoipVideoWebCodecsRenderer$p_4 = function () {
          var t = this,
            n = this.$WAWebVoipVideoWebCodecsRenderer$p_2,
            r = new this.$WAWebVoipVideoWebCodecsRenderer$p_1({
              output: function (r) {
                try {
                  var e;
                  if (n !== t.$WAWebVoipVideoWebCodecsRenderer$p_2) return;
                  ((t.$WAWebVoipVideoWebCodecsRenderer$p_5 = 0),
                    (e = t.$WAWebVoipVideoWebCodecsRenderer$p_6) == null ||
                      e.onDecodedFrame(),
                    (t.$WAWebVoipVideoWebCodecsRenderer$p_7 = 0),
                    t.$WAWebVoipVideoWebCodecsRenderer$p_8++,
                    (t.$WAWebVoipVideoWebCodecsRenderer$p_9 = r.displayWidth),
                    (t.$WAWebVoipVideoWebCodecsRenderer$p_10 = r.displayHeight),
                    t.applyPendingResize());
                  var o = t.$WAWebVoipVideoWebCodecsRenderer$p_11(r.timestamp),
                    a = o.mirror,
                    i = o.orientation;
                  t.renderVideoFrameToCanvas(
                    r,
                    r.displayWidth,
                    r.displayHeight,
                    i,
                    a,
                    !0,
                  );
                } finally {
                  r.close();
                }
              },
              error: function (i) {
                var a;
                if (n === t.$WAWebVoipVideoWebCodecsRenderer$p_2) {
                  if (
                    (t.$WAWebVoipVideoWebCodecsRenderer$p_3 === r &&
                      (t.$WAWebVoipVideoWebCodecsRenderer$p_3 = null),
                    t.$WAWebVoipVideoWebCodecsRenderer$p_12.clear(),
                    ((a = t.$WAWebVoipVideoWebCodecsRenderer$p_6) == null
                      ? void 0
                      : a.handleFailure(i.name)) === !0)
                  ) {
                    R == null || R();
                    return;
                  }
                  (t.$WAWebVoipVideoWebCodecsRenderer$p_5++,
                    (t.$WAWebVoipVideoWebCodecsRenderer$p_13 = Date.now()),
                    R == null || R());
                  var l = O(t.$WAWebVoipVideoWebCodecsRenderer$p_14);
                  t.$WAWebVoipVideoWebCodecsRenderer$p_5 > k
                    ? o("WAWebVoipVideoRendererLogging").ERROR(
                        e ||
                          (e = babelHelpers.taggedTemplateLiteralLoose([
                            "",
                            "",
                            " decoder fatal error, max recovery attempts (",
                            ") exceeded. ",
                            "",
                          ])),
                        E,
                        l,
                        k,
                        i,
                      )
                    : o("WAWebVoipVideoRendererLogging").ERROR(
                        s ||
                          (s = babelHelpers.taggedTemplateLiteralLoose([
                            "",
                            "",
                            " decoder fatal error, will attempt recovery (",
                            "/",
                            "). ",
                            "",
                          ])),
                        E,
                        l,
                        t.$WAWebVoipVideoWebCodecsRenderer$p_5,
                        k,
                        i,
                      );
                }
              },
            });
          return (r.configure(this.$WAWebVoipVideoWebCodecsRenderer$p_15()), r);
        }),
        (a.$WAWebVoipVideoWebCodecsRenderer$p_15 = function () {
          var e;
          return F(
            (e = A(this.$WAWebVoipVideoWebCodecsRenderer$p_14)) != null
              ? e
              : o("WAWebVoipWebCodecsEncoderState").WEBCODECS_H264_CODEC,
          );
        }),
        (a.$WAWebVoipVideoWebCodecsRenderer$p_16 = function (t, n) {
          if (
            t !== this.$WAWebVoipVideoWebCodecsRenderer$p_14 &&
            (o("WAWebVoipVideoRendererLogging").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  "decoder codec ",
                  " -> ",
                  "",
                ])),
              E,
              O(this.$WAWebVoipVideoWebCodecsRenderer$p_14),
              O(t),
            ),
            (this.$WAWebVoipVideoWebCodecsRenderer$p_14 = t),
            this.$WAWebVoipVideoWebCodecsRenderer$p_3 != null &&
              this.$WAWebVoipVideoWebCodecsRenderer$p_17(),
            !n)
          )
            throw new S(
              String(r("err")(E + "Decoder codec changed, awaiting key frame")),
            );
        }),
        (a.$WAWebVoipVideoWebCodecsRenderer$p_17 = function () {
          var e;
          ((this.$WAWebVoipVideoWebCodecsRenderer$p_7 = 0),
            this.$WAWebVoipVideoWebCodecsRenderer$p_12.clear(),
            (e = this.$WAWebVoipVideoWebCodecsRenderer$p_3) == null ||
              e.close(),
            (this.$WAWebVoipVideoWebCodecsRenderer$p_3 =
              this.$WAWebVoipVideoWebCodecsRenderer$p_4()));
        }),
        (a.reset = function () {
          var e,
            n = this.$WAWebVoipVideoWebCodecsRenderer$p_3;
          ((this.$WAWebVoipVideoWebCodecsRenderer$p_5 = 0),
            (this.$WAWebVoipVideoWebCodecsRenderer$p_13 = 0),
            (e = this.$WAWebVoipVideoWebCodecsRenderer$p_6) == null ||
              e.reset(),
            (this.$WAWebVoipVideoWebCodecsRenderer$p_18 = 0),
            (this.$WAWebVoipVideoWebCodecsRenderer$p_8 = 0),
            (this.$WAWebVoipVideoWebCodecsRenderer$p_9 = 0),
            (this.$WAWebVoipVideoWebCodecsRenderer$p_10 = 0),
            (this.$WAWebVoipVideoWebCodecsRenderer$p_19 = 0),
            t.prototype.reset.call(this),
            this.$WAWebVoipVideoWebCodecsRenderer$p_2++,
            (this.$WAWebVoipVideoWebCodecsRenderer$p_3 = null),
            this.$WAWebVoipVideoWebCodecsRenderer$p_17(),
            n &&
              n.state !== "closed" &&
              n.flush().finally(function () {
                n.state !== "closed" && n.close();
              }));
        }),
        (a.requireKeyframe = function () {
          var e = this.$WAWebVoipVideoWebCodecsRenderer$p_3;
          if ((e == null ? void 0 : e.state) === "configured") {
            var t = e.decodeQueueSize;
            (e.reset(),
              e.configure(this.$WAWebVoipVideoWebCodecsRenderer$p_15()),
              o("WAWebVoipVideoRendererLogging").LOG(
                c ||
                  (c = babelHelpers.taggedTemplateLiteralLoose([
                    "",
                    "requireKeyframe: decoder reset and reconfigured, [[key chunk required]] = true, decodeQueueSizeBeforeReset=",
                    "",
                  ])),
                E,
                t,
              ));
          }
        }),
        (a.enableSoftwareFallback = function (t) {
          var e = this;
          this.$WAWebVoipVideoWebCodecsRenderer$p_6 = t({
            replaceDecoder: function () {
              return e.$WAWebVoipVideoWebCodecsRenderer$p_17();
            },
            resumeDecoderRecovery: function () {
              ((e.$WAWebVoipVideoWebCodecsRenderer$p_5 = Math.max(
                e.$WAWebVoipVideoWebCodecsRenderer$p_5,
                1,
              )),
                (e.$WAWebVoipVideoWebCodecsRenderer$p_13 = 0));
            },
            retryDecoderAfterCooldown: function () {
              ((e.$WAWebVoipVideoWebCodecsRenderer$p_5 = 1),
                (e.$WAWebVoipVideoWebCodecsRenderer$p_13 = Date.now()));
            },
          });
        }),
        (a.onSoftwareDecoderSwitchFailed = function () {
          var e;
          (e = this.$WAWebVoipVideoWebCodecsRenderer$p_6) == null ||
            e.onSwitchFailed();
        }),
        (a.cleanup = function () {
          var e, n;
          ((e = this.$WAWebVoipVideoWebCodecsRenderer$p_6) == null ||
            e.dispose(),
            this.$WAWebVoipVideoWebCodecsRenderer$p_2++,
            (n = this.$WAWebVoipVideoWebCodecsRenderer$p_3) == null ||
              n.close(),
            (this.$WAWebVoipVideoWebCodecsRenderer$p_3 = null),
            t.prototype.cleanup.call(this));
        }),
        (n.checkAvailability = async function () {
          return (await n.checkAvailabilityResult()) === "pass";
        }),
        (n.checkAvailabilityResult = async function () {
          return (await n.probeAvailability()).result;
        }),
        (n.probeAvailability = function (t, r) {
          t === void 0 && (t = !1);
          var e = r === void 0 ? {} : r,
            o = e.decodeStoredKeyFrame,
            a = o === void 0 ? !1 : o;
          return (
            n.$WAWebVoipVideoWebCodecsRenderer$p_20 == null &&
              (n.$WAWebVoipVideoWebCodecsRenderer$p_20 =
                n.$WAWebVoipVideoWebCodecsRenderer$p_21(t ? w : M, a)),
            n.$WAWebVoipVideoWebCodecsRenderer$p_20
          );
        }),
        (n.getAvailabilityResult = function () {
          var e;
          return (e = n.$WAWebVoipVideoWebCodecsRenderer$p_20) == null
            ? void 0
            : e.then(function (e) {
                return e.result;
              });
        }),
        (n.resetAvailabilityForTests = function () {
          n.$WAWebVoipVideoWebCodecsRenderer$p_20 = null;
        }),
        (n.$WAWebVoipVideoWebCodecsRenderer$p_21 = async function (t, r) {
          var e = window.performance.now();
          if (
            typeof window == "undefined" ||
            typeof window.VideoDecoder != "function"
          )
            return B("unsupported_config");
          var a = await window.VideoDecoder.isConfigSupported(
              F(o("WAWebVoipWebCodecsEncoderState").WEBCODECS_H264_CODEC),
            ),
            i = a.supported;
          if (i == null || !i)
            return (
              o("WAWebVoipVideoRendererLogging").LOG(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "",
                    "H264 decoder not supported",
                  ])),
                E,
              ),
              B("unsupported_config")
            );
          if (!r && typeof window.VideoEncoder != "function")
            return (
              o("WAWebVoipVideoRendererLogging").LOG(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "",
                    "VideoEncoder not available, skipping decode probe",
                  ])),
                E,
              ),
              B("unsupported_config")
            );
          var l = B("threw");
          try {
            l = r
              ? await o("WAWebVoipH264DecodeProbe").probeStoredH264KeyFrame(
                  F(o("WAWebVoipWebCodecsEncoderState").WEBCODECS_H264_CODEC),
                  t,
                  M,
                )
              : await n.$WAWebVoipVideoWebCodecsRenderer$p_22(t);
          } catch (e) {}
          var s = Math.round(window.performance.now() - e);
          return l.result !== "pass"
            ? (o("WAWebVoipVideoRendererLogging").LOG(
                p || (p = babelHelpers.taggedTemplateLiteralLoose(["", ""])),
                E +
                  "H264 decoder probe failed (" +
                  l.result +
                  ") in " +
                  s +
                  "ms \u2014 falling back to WASM decode",
              ),
              l)
            : (o("WAWebVoipVideoRendererLogging").LOG(
                _ || (_ = babelHelpers.taggedTemplateLiteralLoose(["", ""])),
                E + "H264 decoder supported and probe passed in " + s + "ms",
              ),
              l);
        }),
        (n.$WAWebVoipVideoWebCodecsRenderer$p_22 = async function (t) {
          var e = null,
            n = null,
            a = null,
            i = new Promise(function (i) {
              var l,
                s,
                u = !1,
                c = function (t) {
                  u || ((u = !0), i(t));
                },
                d = window.setTimeout(function () {
                  return c("timeout");
                }, t);
              ((n = new VideoDecoder({
                output: function (t) {
                  (t.close(), window.clearTimeout(d), c("pass"));
                },
                error: function () {
                  (window.clearTimeout(d), c("decoder_error"));
                },
              })),
                n.configure(
                  F(o("WAWebVoipWebCodecsEncoderState").WEBCODECS_H264_CODEC),
                ));
              var m = !1;
              ((e = new VideoEncoder({
                output: function (t) {
                  if (!m) {
                    if (((m = !0), n == null || n.state === "closed")) {
                      (window.clearTimeout(d), c("decoder_error"));
                      return;
                    }
                    var e = n;
                    try {
                      e.decode(t);
                    } catch (e) {
                      (o("WAWebVoipVideoRendererLogging").WARN(
                        f ||
                          (f = babelHelpers.taggedTemplateLiteralLoose([
                            "",
                            "probe decode threw, treating decoder as unsupported: ",
                            "",
                          ])),
                        E,
                        String(e),
                      ),
                        window.clearTimeout(d),
                        c("decoder_error"));
                      return;
                    }
                    e.flush().then(
                      function () {
                        (window.clearTimeout(d), c("no_output"));
                      },
                      function () {
                        (window.clearTimeout(d), c("decoder_error"));
                      },
                    );
                  }
                },
                error: function () {
                  (window.clearTimeout(d), c("encoder_error"));
                },
              })),
                e.configure({
                  codec: o("WAWebVoipWebCodecsEncoderState")
                    .WEBCODECS_H264_CODEC,
                  width: P,
                  height: N,
                  avc: { format: "annexb" },
                }));
              var p = r("WAWebVoipVideoFrameCtor")();
              if (p == null) {
                (window.clearTimeout(d), c("unsupported_config"));
                return;
              }
              var _ = new Uint8Array(P * N * 4);
              ((a = new p(_, {
                format: "RGBA",
                codedWidth: P,
                codedHeight: N,
                timestamp: 0,
              })),
                (l = e) == null || l.encode(a, { keyFrame: !0 }),
                (s = e) == null ||
                  s.flush().catch(function () {
                    (window.clearTimeout(d), c("encoder_error"));
                  }));
            })
              .catch(function () {
                return "threw";
              })
              .finally(function () {
                var t;
                ((t = a) == null || t.close(),
                  e != null && e.state !== "closed" && e.close(),
                  n != null && n.state !== "closed" && n.close());
              }),
            l = await Promise.race([
              i,
              new Promise(function (e) {
                window.setTimeout(function () {
                  return e("timeout");
                }, M);
              }),
            ]);
          return { finalResult: i, result: l };
        }),
        (n.checkAv1DecodeAvailability = function () {
          return (
            n.$WAWebVoipVideoWebCodecsRenderer$p_23 == null &&
              (n.$WAWebVoipVideoWebCodecsRenderer$p_23 =
                n.$WAWebVoipVideoWebCodecsRenderer$p_24()),
            n.$WAWebVoipVideoWebCodecsRenderer$p_23
          );
        }),
        (n.hasAvailabilityProbe = function () {
          return n.$WAWebVoipVideoWebCodecsRenderer$p_20 != null;
        }),
        (n.$WAWebVoipVideoWebCodecsRenderer$p_24 = async function () {
          if (
            typeof window == "undefined" ||
            typeof window.VideoDecoder != "function" ||
            typeof window.EncodedVideoChunk != "function"
          )
            return !1;
          var e = window.performance.now();
          try {
            var t = await o(
                "WAWebVoipAv1DecodeProbe",
              ).probeWebCodecsAv1Decode(),
              n = Math.round(window.performance.now() - e);
            return (
              t.decoded
                ? o("WAWebVoipVideoRendererLogging").LOG(
                    g ||
                      (g = babelHelpers.taggedTemplateLiteralLoose([
                        "",
                        "AV1 decoder probe passed in ",
                        "ms",
                      ])),
                    E,
                    n,
                  )
                : o("WAWebVoipVideoRendererLogging").LOG(
                    h ||
                      (h = babelHelpers.taggedTemplateLiteralLoose([
                        "",
                        "AV1 decoder probe failed in ",
                        "ms: ",
                        "",
                      ])),
                    E,
                    n,
                    t.reason,
                  ),
              t.decoded
            );
          } catch (e) {
            return (
              o("WAWebVoipVideoRendererLogging").WARN(
                y ||
                  (y = babelHelpers.taggedTemplateLiteralLoose([
                    "",
                    "AV1 decoder probe threw, treating AV1 as unsupported: ",
                    "",
                  ])),
                E,
                String(e),
              ),
              !1
            );
          }
        }),
        (a.renderFrame = function (n) {
          var e,
            r = n.format,
            a = n.frameBuffer,
            i = n.height,
            l = n.isKeyFrame,
            s = n.mirror,
            u = n.orientation,
            c = n.timestamp,
            d = n.width;
          if (A(r) != null) {
            (this.$WAWebVoipVideoWebCodecsRenderer$p_16(r, l),
              this.$WAWebVoipVideoWebCodecsRenderer$p_3 ||
                this.$WAWebVoipVideoWebCodecsRenderer$p_25(l));
            var m = (c * 1e3) / 90;
            try {
              (this.$WAWebVoipVideoWebCodecsRenderer$p_26({
                frameBuffer: a,
                isKeyFrame: l,
                timestampMicros: m,
              }),
                this.$WAWebVoipVideoWebCodecsRenderer$p_27(m, {
                  orientation: u,
                  mirror: s,
                }),
                this.$WAWebVoipVideoWebCodecsRenderer$p_18++);
              var p = self.performance.now();
              (this.$WAWebVoipVideoWebCodecsRenderer$p_28(p, l),
                p - this.$WAWebVoipVideoWebCodecsRenderer$p_19 >= $ &&
                  (o("WAWebVoipVideoRendererLogging").LOG(
                    C ||
                      (C = babelHelpers.taggedTemplateLiteralLoose([
                        "",
                        "[webcodec-decode] fed=",
                        " decoded=",
                        " last=",
                        "x",
                        " pending=",
                        "",
                      ])),
                    E,
                    this.$WAWebVoipVideoWebCodecsRenderer$p_18,
                    this.$WAWebVoipVideoWebCodecsRenderer$p_8,
                    this.$WAWebVoipVideoWebCodecsRenderer$p_9,
                    this.$WAWebVoipVideoWebCodecsRenderer$p_10,
                    this.$WAWebVoipVideoWebCodecsRenderer$p_7,
                  ),
                  (this.$WAWebVoipVideoWebCodecsRenderer$p_19 = p)),
                this.$WAWebVoipVideoWebCodecsRenderer$p_29(p));
            } catch (e) {
              throw e instanceof Error && e.name === "DataError"
                ? new S(String(e))
                : e;
            }
            return;
          }
          ((e = this.$WAWebVoipVideoWebCodecsRenderer$p_6) == null ||
            e.onSoftwareFrame(),
            t.prototype.renderFrame.call(this, {
              format: r,
              frameBuffer: a,
              height: i,
              isKeyFrame: l,
              mirror: s,
              orientation: u,
              timestamp: c,
              width: d,
            }));
        }),
        (a.$WAWebVoipVideoWebCodecsRenderer$p_27 = function (t, n) {
          var e = this.$WAWebVoipVideoWebCodecsRenderer$p_12.get(t);
          (e ||
            ((e = []), this.$WAWebVoipVideoWebCodecsRenderer$p_12.set(t, e)),
            e.push(n));
        }),
        (a.$WAWebVoipVideoWebCodecsRenderer$p_11 = function (t) {
          var e,
            n = this.$WAWebVoipVideoWebCodecsRenderer$p_12.get(t),
            r = {
              orientation: o("WAWebVoipMediaEnums").Orientation.Normal,
              mirror: !1,
            };
          if (!n) return r;
          var a = (e = n.shift()) != null ? e : r;
          return (
            n.length === 0 &&
              this.$WAWebVoipVideoWebCodecsRenderer$p_12.delete(t),
            a
          );
        }),
        (a.$WAWebVoipVideoWebCodecsRenderer$p_26 = function (t) {
          var e,
            n = t.frameBuffer,
            r = t.isKeyFrame,
            o = t.timestampMicros,
            a = {
              type: r ? "key" : "delta",
              timestamp: o,
              data: n,
              transfer: [n],
            },
            i = new EncodedVideoChunk(a);
          (e = this.$WAWebVoipVideoWebCodecsRenderer$p_3) == null ||
            e.decode(i);
        }),
        (a.$WAWebVoipVideoWebCodecsRenderer$p_28 = function (t, n) {
          if (this.$WAWebVoipVideoWebCodecsRenderer$p_7 === 0) {
            var e;
            ((this.$WAWebVoipVideoWebCodecsRenderer$p_30 = t),
              (this.$WAWebVoipVideoWebCodecsRenderer$p_31 = null),
              (this.$WAWebVoipVideoWebCodecsRenderer$p_32 =
                n &&
                this.$WAWebVoipVideoWebCodecsRenderer$p_14 ===
                  o("WAWebVoipMediaEnums").WAWebVoipVideoFormat.H264 &&
                ((e = this.$WAWebVoipVideoWebCodecsRenderer$p_6) == null ||
                e.isRetryingStall == null
                  ? void 0
                  : e.isRetryingStall()) === !0
                  ? D
                  : T));
          }
          this.$WAWebVoipVideoWebCodecsRenderer$p_7++;
        }),
        (a.$WAWebVoipVideoWebCodecsRenderer$p_29 = function (t) {
          var e,
            n,
            a = t - this.$WAWebVoipVideoWebCodecsRenderer$p_30;
          if (
            !(
              this.$WAWebVoipVideoWebCodecsRenderer$p_7 <
                this.$WAWebVoipVideoWebCodecsRenderer$p_32.minFrames ||
              a < this.$WAWebVoipVideoWebCodecsRenderer$p_32.minMs
            )
          ) {
            var i =
              (e = this.$WAWebVoipVideoWebCodecsRenderer$p_31) != null ? e : t;
            if (
              ((this.$WAWebVoipVideoWebCodecsRenderer$p_31 = i), !(t - i < x))
            )
              throw (
                o("WAWebVoipVideoRendererLogging").ERROR(
                  b ||
                    (b = babelHelpers.taggedTemplateLiteralLoose([
                      "",
                      "Watchdog: no output after ",
                      " frames in ",
                      "ms, resetting decoder",
                    ])),
                  E,
                  this.$WAWebVoipVideoWebCodecsRenderer$p_7,
                  a,
                ),
                ((n = this.$WAWebVoipVideoWebCodecsRenderer$p_6) == null
                  ? void 0
                  : n.handleFailure("stall")) === !0
                  ? this.$WAWebVoipVideoWebCodecsRenderer$p_33()
                  : this.$WAWebVoipVideoWebCodecsRenderer$p_17(),
                new S(String(r("err")(E + "Decoder output stalled")))
              );
          }
        }),
        (a.$WAWebVoipVideoWebCodecsRenderer$p_25 = function (t) {
          var e,
            n =
              (e = this.$WAWebVoipVideoWebCodecsRenderer$p_6) == null
                ? void 0
                : e.takeDecoderAction();
          if (
            (n == null && this.$WAWebVoipVideoWebCodecsRenderer$p_34(),
            !(
              t &&
              this.$WAWebVoipVideoWebCodecsRenderer$p_6 != null &&
              this.$WAWebVoipVideoWebCodecsRenderer$p_3 != null
            ))
          )
            throw new S(
              String(
                r("err")(
                  E +
                    (n != null ? n : "Decoder recovered, requesting key frame"),
                ),
              ),
            );
        }),
        (a.$WAWebVoipVideoWebCodecsRenderer$p_34 = function () {
          if (this.$WAWebVoipVideoWebCodecsRenderer$p_5 === 0)
            throw new S(
              String(r("err")(E + "Decoder not available, awaiting reset")),
            );
          if (this.$WAWebVoipVideoWebCodecsRenderer$p_5 > k)
            throw r("err")(
              "" +
                E +
                O(this.$WAWebVoipVideoWebCodecsRenderer$p_14) +
                " Decoder closed due to fatal error",
            );
          if (Date.now() - this.$WAWebVoipVideoWebCodecsRenderer$p_13 < I)
            throw new S(String(r("err")(E + "Decoder recovery cooldown")));
          (o("WAWebVoipVideoRendererLogging").LOG(
            v ||
              (v = babelHelpers.taggedTemplateLiteralLoose([
                "",
                "Recreating ",
                " decoder after fatal error (attempt ",
                "/",
                ")",
              ])),
            E,
            O(this.$WAWebVoipVideoWebCodecsRenderer$p_14),
            this.$WAWebVoipVideoWebCodecsRenderer$p_5,
            k,
          ),
            this.$WAWebVoipVideoWebCodecsRenderer$p_17());
        }),
        (a.$WAWebVoipVideoWebCodecsRenderer$p_33 = function () {
          var e;
          ((this.$WAWebVoipVideoWebCodecsRenderer$p_7 = 0),
            this.$WAWebVoipVideoWebCodecsRenderer$p_12.clear(),
            this.$WAWebVoipVideoWebCodecsRenderer$p_2++,
            (e = this.$WAWebVoipVideoWebCodecsRenderer$p_3) == null ||
              e.close(),
            (this.$WAWebVoipVideoWebCodecsRenderer$p_3 = null));
        }),
        n
      );
    })(o("WAWebVoipVideoRasterRenderer").WAWebVoipVideoFrameRenderer);
    ((l.KeyFrameNeededError = S),
      (l.setFatalErrorCallback = L),
      (l.WAWebVoipVideoWebCodecsRenderer = W));
  },
  98,
);
