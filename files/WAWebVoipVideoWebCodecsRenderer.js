__d(
  "WAWebVoipVideoWebCodecsRenderer",
  [
    "WAWebVoipAv1DecodeProbe",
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
      T = 30,
      D = 5e3,
      x = 320,
      $ = 240;
    function P(e) {
      return e === o("WAWebVoipMediaEnums").WAWebVoipVideoFormat.H264
        ? o("WAWebVoipWebCodecsEncoderState").WEBCODECS_H264_CODEC
        : e === o("WAWebVoipMediaEnums").WAWebVoipVideoFormat.AV1
          ? o("WAWebVoipAv1DecodeProbe").WEBCODECS_AV1_DECODER_CODEC
          : null;
    }
    function N(e) {
      return { codec: e, optimizeForLatency: !0 };
    }
    function M(e) {
      return e === o("WAWebVoipMediaEnums").WAWebVoipVideoFormat.AV1
        ? "AV1"
        : "H264";
    }
    var w = (function (t) {
      function n(e, n) {
        var r;
        return (
          (r = t.call(this, e) || this),
          (r.$WAWebVoipVideoWebCodecsRenderer$p_13 = o(
            "WAWebVoipMediaEnums",
          ).WAWebVoipVideoFormat.H264),
          (r.$WAWebVoipVideoWebCodecsRenderer$p_11 = new Map()),
          (r.$WAWebVoipVideoWebCodecsRenderer$p_5 = 0),
          (r.$WAWebVoipVideoWebCodecsRenderer$p_12 = 0),
          (r.$WAWebVoipVideoWebCodecsRenderer$p_6 = 0),
          (r.$WAWebVoipVideoWebCodecsRenderer$p_17 = 0),
          (r.$WAWebVoipVideoWebCodecsRenderer$p_7 = 0),
          (r.$WAWebVoipVideoWebCodecsRenderer$p_8 = 0),
          (r.$WAWebVoipVideoWebCodecsRenderer$p_9 = 0),
          (r.$WAWebVoipVideoWebCodecsRenderer$p_18 = 0),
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
                  if (n !== t.$WAWebVoipVideoWebCodecsRenderer$p_2) return;
                  ((t.$WAWebVoipVideoWebCodecsRenderer$p_5 = 0),
                    (t.$WAWebVoipVideoWebCodecsRenderer$p_6 = 0),
                    t.$WAWebVoipVideoWebCodecsRenderer$p_7++,
                    (t.$WAWebVoipVideoWebCodecsRenderer$p_8 = r.displayWidth),
                    (t.$WAWebVoipVideoWebCodecsRenderer$p_9 = r.displayHeight),
                    t.applyPendingResize());
                  var e = t.$WAWebVoipVideoWebCodecsRenderer$p_10(r.timestamp),
                    o = e.mirror,
                    a = e.orientation;
                  t.renderVideoFrameToCanvas(
                    r,
                    r.displayWidth,
                    r.displayHeight,
                    a,
                    o,
                    !0,
                  );
                } finally {
                  r.close();
                }
              },
              error: function (i) {
                if (n === t.$WAWebVoipVideoWebCodecsRenderer$p_2) {
                  (t.$WAWebVoipVideoWebCodecsRenderer$p_3 === r &&
                    (t.$WAWebVoipVideoWebCodecsRenderer$p_3 = null),
                    t.$WAWebVoipVideoWebCodecsRenderer$p_11.clear(),
                    t.$WAWebVoipVideoWebCodecsRenderer$p_5++,
                    (t.$WAWebVoipVideoWebCodecsRenderer$p_12 = Date.now()),
                    R == null || R());
                  var a = M(t.$WAWebVoipVideoWebCodecsRenderer$p_13);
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
                        a,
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
                        a,
                        t.$WAWebVoipVideoWebCodecsRenderer$p_5,
                        k,
                        i,
                      );
                }
              },
            });
          return (r.configure(this.$WAWebVoipVideoWebCodecsRenderer$p_14()), r);
        }),
        (a.$WAWebVoipVideoWebCodecsRenderer$p_14 = function () {
          var e;
          return N(
            (e = P(this.$WAWebVoipVideoWebCodecsRenderer$p_13)) != null
              ? e
              : o("WAWebVoipWebCodecsEncoderState").WEBCODECS_H264_CODEC,
          );
        }),
        (a.$WAWebVoipVideoWebCodecsRenderer$p_15 = function (t, n) {
          if (
            t !== this.$WAWebVoipVideoWebCodecsRenderer$p_13 &&
            (o("WAWebVoipVideoRendererLogging").LOG(
              u ||
                (u = babelHelpers.taggedTemplateLiteralLoose([
                  "",
                  "decoder codec ",
                  " -> ",
                  "",
                ])),
              E,
              M(this.$WAWebVoipVideoWebCodecsRenderer$p_13),
              M(t),
            ),
            (this.$WAWebVoipVideoWebCodecsRenderer$p_13 = t),
            this.$WAWebVoipVideoWebCodecsRenderer$p_3 != null &&
              this.$WAWebVoipVideoWebCodecsRenderer$p_16(),
            !n)
          )
            throw new S(
              String(r("err")(E + "Decoder codec changed, awaiting key frame")),
            );
        }),
        (a.$WAWebVoipVideoWebCodecsRenderer$p_16 = function () {
          var e;
          ((this.$WAWebVoipVideoWebCodecsRenderer$p_6 = 0),
            this.$WAWebVoipVideoWebCodecsRenderer$p_11.clear(),
            (e = this.$WAWebVoipVideoWebCodecsRenderer$p_3) == null ||
              e.close(),
            (this.$WAWebVoipVideoWebCodecsRenderer$p_3 =
              this.$WAWebVoipVideoWebCodecsRenderer$p_4()));
        }),
        (a.reset = function () {
          var e = this.$WAWebVoipVideoWebCodecsRenderer$p_3;
          ((this.$WAWebVoipVideoWebCodecsRenderer$p_5 = 0),
            (this.$WAWebVoipVideoWebCodecsRenderer$p_12 = 0),
            (this.$WAWebVoipVideoWebCodecsRenderer$p_17 = 0),
            (this.$WAWebVoipVideoWebCodecsRenderer$p_7 = 0),
            (this.$WAWebVoipVideoWebCodecsRenderer$p_8 = 0),
            (this.$WAWebVoipVideoWebCodecsRenderer$p_9 = 0),
            (this.$WAWebVoipVideoWebCodecsRenderer$p_18 = 0),
            t.prototype.reset.call(this),
            this.$WAWebVoipVideoWebCodecsRenderer$p_2++,
            (this.$WAWebVoipVideoWebCodecsRenderer$p_3 = null),
            this.$WAWebVoipVideoWebCodecsRenderer$p_16(),
            e &&
              e.state !== "closed" &&
              e.flush().finally(function () {
                e.state !== "closed" && e.close();
              }));
        }),
        (a.requireKeyframe = function () {
          var e = this.$WAWebVoipVideoWebCodecsRenderer$p_3;
          if ((e == null ? void 0 : e.state) === "configured") {
            var t = e.decodeQueueSize;
            (e.reset(),
              e.configure(this.$WAWebVoipVideoWebCodecsRenderer$p_14()),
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
        (a.cleanup = function () {
          var e;
          (this.$WAWebVoipVideoWebCodecsRenderer$p_2++,
            (e = this.$WAWebVoipVideoWebCodecsRenderer$p_3) == null ||
              e.close(),
            (this.$WAWebVoipVideoWebCodecsRenderer$p_3 = null),
            t.prototype.cleanup.call(this));
        }),
        (n.checkAvailability = async function () {
          return (
            n.$WAWebVoipVideoWebCodecsRenderer$p_19 == null &&
              (n.$WAWebVoipVideoWebCodecsRenderer$p_19 =
                n.$WAWebVoipVideoWebCodecsRenderer$p_20()),
            n.$WAWebVoipVideoWebCodecsRenderer$p_19
          );
        }),
        (n.$WAWebVoipVideoWebCodecsRenderer$p_20 = async function () {
          var e = window.performance.now();
          if (
            typeof window == "undefined" ||
            typeof window.VideoDecoder != "function"
          )
            return !1;
          var t = await window.VideoDecoder.isConfigSupported(
              N(o("WAWebVoipWebCodecsEncoderState").WEBCODECS_H264_CODEC),
            ),
            r = t.supported;
          if (r == null || !r)
            return (
              o("WAWebVoipVideoRendererLogging").LOG(
                d ||
                  (d = babelHelpers.taggedTemplateLiteralLoose([
                    "",
                    "H264 decoder not supported",
                  ])),
                E,
              ),
              !1
            );
          if (typeof window.VideoEncoder != "function")
            return (
              o("WAWebVoipVideoRendererLogging").LOG(
                m ||
                  (m = babelHelpers.taggedTemplateLiteralLoose([
                    "",
                    "VideoEncoder not available, skipping decode probe",
                  ])),
                E,
              ),
              !1
            );
          var a = !1;
          try {
            a = await n.$WAWebVoipVideoWebCodecsRenderer$p_21();
          } catch (e) {}
          var i = Math.round(window.performance.now() - e);
          return a
            ? (o("WAWebVoipVideoRendererLogging").LOG(
                _ || (_ = babelHelpers.taggedTemplateLiteralLoose(["", ""])),
                E + "H264 decoder supported and probe passed in " + i + "ms",
              ),
              !0)
            : (o("WAWebVoipVideoRendererLogging").LOG(
                p || (p = babelHelpers.taggedTemplateLiteralLoose(["", ""])),
                E +
                  "H264 decoder probe failed in " +
                  i +
                  "ms \u2014 falling back to WASM decode",
              ),
              !1);
        }),
        (n.$WAWebVoipVideoWebCodecsRenderer$p_21 = async function () {
          var e = 2e3,
            t = null,
            n = null,
            a = null;
          try {
            var i = await new Promise(function (i) {
              var l,
                s,
                u = !1,
                c = function (t) {
                  u || ((u = !0), i(t));
                },
                d = window.setTimeout(function () {
                  return c(!1);
                }, e);
              ((n = new VideoDecoder({
                output: function (t) {
                  (t.close(), window.clearTimeout(d), c(!0));
                },
                error: function () {
                  (window.clearTimeout(d), c(!1));
                },
              })),
                n.configure(
                  N(o("WAWebVoipWebCodecsEncoderState").WEBCODECS_H264_CODEC),
                ));
              var m = !1;
              ((t = new VideoEncoder({
                output: function (t) {
                  if (!m) {
                    if (((m = !0), n == null || n.state === "closed")) {
                      (window.clearTimeout(d), c(!1));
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
                        c(!1));
                      return;
                    }
                    e.flush().then(
                      function () {
                        (window.clearTimeout(d), c(!1));
                      },
                      function () {
                        (window.clearTimeout(d), c(!1));
                      },
                    );
                  }
                },
                error: function () {
                  (window.clearTimeout(d), c(!1));
                },
              })),
                t.configure({
                  codec: o("WAWebVoipWebCodecsEncoderState")
                    .WEBCODECS_H264_CODEC,
                  width: x,
                  height: $,
                  avc: { format: "annexb" },
                }));
              var p = r("WAWebVoipVideoFrameCtor")();
              if (p == null) {
                (window.clearTimeout(d), c(!1));
                return;
              }
              var _ = new Uint8Array(x * $ * 4);
              ((a = new p(_, {
                format: "RGBA",
                codedWidth: x,
                codedHeight: $,
                timestamp: 0,
              })),
                (l = t) == null || l.encode(a, { keyFrame: !0 }),
                (s = t) == null ||
                  s.flush().catch(function () {
                    (window.clearTimeout(d), c(!1));
                  }));
            });
            return i;
          } catch (e) {
            return !1;
          } finally {
            var l;
            ((l = a) == null || l.close(),
              t != null && t.state !== "closed" && t.close(),
              n != null && n.state !== "closed" && n.close());
          }
        }),
        (n.checkAv1DecodeAvailability = function () {
          return (
            n.$WAWebVoipVideoWebCodecsRenderer$p_22 == null &&
              (n.$WAWebVoipVideoWebCodecsRenderer$p_22 =
                n.$WAWebVoipVideoWebCodecsRenderer$p_23()),
            n.$WAWebVoipVideoWebCodecsRenderer$p_22
          );
        }),
        (n.$WAWebVoipVideoWebCodecsRenderer$p_23 = async function () {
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
          var e = n.format,
            a = n.frameBuffer,
            i = n.height,
            l = n.isKeyFrame,
            s = n.mirror,
            u = n.orientation,
            c = n.timestamp,
            d = n.width;
          if (P(e) != null) {
            if (
              (this.$WAWebVoipVideoWebCodecsRenderer$p_15(e, l),
              !this.$WAWebVoipVideoWebCodecsRenderer$p_3)
            )
              throw this.$WAWebVoipVideoWebCodecsRenderer$p_5 === 0
                ? new S(
                    String(
                      r("err")(E + "Decoder not available, awaiting reset"),
                    ),
                  )
                : this.$WAWebVoipVideoWebCodecsRenderer$p_5 > k
                  ? r("err")(
                      "" + E + M(e) + " Decoder closed due to fatal error",
                    )
                  : Date.now() - this.$WAWebVoipVideoWebCodecsRenderer$p_12 < I
                    ? new S(String(r("err")(E + "Decoder recovery cooldown")))
                    : (o("WAWebVoipVideoRendererLogging").LOG(
                        C ||
                          (C = babelHelpers.taggedTemplateLiteralLoose([
                            "",
                            "Recreating ",
                            " decoder after fatal error (attempt ",
                            "/",
                            ")",
                          ])),
                        E,
                        M(e),
                        this.$WAWebVoipVideoWebCodecsRenderer$p_5,
                        k,
                      ),
                      this.$WAWebVoipVideoWebCodecsRenderer$p_16(),
                      new S(
                        String(
                          r("err")(
                            E + "Decoder recovered, requesting key frame",
                          ),
                        ),
                      ));
            var m = (c * 1e3) / 90;
            try {
              (this.$WAWebVoipVideoWebCodecsRenderer$p_24({
                frameBuffer: a,
                isKeyFrame: l,
                timestampMicros: m,
              }),
                this.$WAWebVoipVideoWebCodecsRenderer$p_25(m, {
                  orientation: u,
                  mirror: s,
                }),
                this.$WAWebVoipVideoWebCodecsRenderer$p_17++,
                this.$WAWebVoipVideoWebCodecsRenderer$p_6++);
              var p = Date.now();
              (p - this.$WAWebVoipVideoWebCodecsRenderer$p_18 >= D &&
                (o("WAWebVoipVideoRendererLogging").LOG(
                  b ||
                    (b = babelHelpers.taggedTemplateLiteralLoose([
                      "",
                      "[webcodec-decode] fed=",
                      " decoded=",
                      " last=",
                      "x",
                      " pending=",
                      "",
                    ])),
                  E,
                  this.$WAWebVoipVideoWebCodecsRenderer$p_17,
                  this.$WAWebVoipVideoWebCodecsRenderer$p_7,
                  this.$WAWebVoipVideoWebCodecsRenderer$p_8,
                  this.$WAWebVoipVideoWebCodecsRenderer$p_9,
                  this.$WAWebVoipVideoWebCodecsRenderer$p_6,
                ),
                (this.$WAWebVoipVideoWebCodecsRenderer$p_18 = p)),
                this.$WAWebVoipVideoWebCodecsRenderer$p_26());
            } catch (e) {
              throw e instanceof Error && e.name === "DataError"
                ? new S(String(e))
                : e;
            }
            return;
          }
          t.prototype.renderFrame.call(this, {
            format: e,
            frameBuffer: a,
            height: i,
            isKeyFrame: l,
            mirror: s,
            orientation: u,
            timestamp: c,
            width: d,
          });
        }),
        (a.$WAWebVoipVideoWebCodecsRenderer$p_25 = function (t, n) {
          var e = this.$WAWebVoipVideoWebCodecsRenderer$p_11.get(t);
          (e ||
            ((e = []), this.$WAWebVoipVideoWebCodecsRenderer$p_11.set(t, e)),
            e.push(n));
        }),
        (a.$WAWebVoipVideoWebCodecsRenderer$p_10 = function (t) {
          var e,
            n = this.$WAWebVoipVideoWebCodecsRenderer$p_11.get(t),
            r = {
              orientation: o("WAWebVoipMediaEnums").Orientation.Normal,
              mirror: !1,
            };
          if (!n) return r;
          var a = (e = n.shift()) != null ? e : r;
          return (
            n.length === 0 &&
              this.$WAWebVoipVideoWebCodecsRenderer$p_11.delete(t),
            a
          );
        }),
        (a.$WAWebVoipVideoWebCodecsRenderer$p_24 = function (t) {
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
        (a.$WAWebVoipVideoWebCodecsRenderer$p_26 = function () {
          if (this.$WAWebVoipVideoWebCodecsRenderer$p_6 >= T)
            throw (
              o("WAWebVoipVideoRendererLogging").ERROR(
                v ||
                  (v = babelHelpers.taggedTemplateLiteralLoose([
                    "",
                    "Watchdog: no output after ",
                    " frames, resetting decoder",
                  ])),
                E,
                this.$WAWebVoipVideoWebCodecsRenderer$p_6,
              ),
              this.$WAWebVoipVideoWebCodecsRenderer$p_16(),
              new S(String(r("err")(E + "Decoder output stalled")))
            );
        }),
        n
      );
    })(o("WAWebVoipVideoRasterRenderer").WAWebVoipVideoFrameRenderer);
    ((l.KeyFrameNeededError = S),
      (l.setFatalErrorCallback = L),
      (l.WAWebVoipVideoWebCodecsRenderer = w));
  },
  98,
);
