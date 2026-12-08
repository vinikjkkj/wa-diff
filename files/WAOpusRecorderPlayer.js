__d(
  "WAOpusRecorderPlayer",
  [
    "Promise",
    "WABinary",
    "WABlobToArrayBuffer",
    "WALogger",
    "WAOpusRecorderWorkerClient",
    "err",
    "justknobx",
  ],
  function (t, n, r, o, a, i, l) {
    var e,
      s,
      u,
      c,
      d,
      m,
      p = "audio/wav",
      _ = 44,
      f = 2,
      g = 4096,
      h = 48e3,
      y = 2,
      C,
      b = 0;
    function v() {
      return (b++, C || (C = new window.AudioContext()), C);
    }
    function S() {
      if ((b--, b === 0 && C)) {
        try {
          C.close().catch(function (t) {
            o("WALogger").WARN(
              e ||
                (e = babelHelpers.taggedTemplateLiteralLoose([
                  "releaseAudioContext close async error: ",
                  "",
                ])),
              t,
            );
          });
        } catch (e) {
          o("WALogger").WARN(
            s ||
              (s = babelHelpers.taggedTemplateLiteralLoose([
                "releaseAudioContext close sync error: ",
                "",
              ])),
            e,
          );
        }
        C = void 0;
      }
    }
    var R = (function () {
      function e(e, t) {
        ((this.oggBlob = e), (this.$1 = t != null ? t : {}));
      }
      var t = e.prototype;
      return (
        (t.generateBlob = function () {
          var e = this.$1,
            t = e.maxDurationMs,
            n = e.timeoutMs;
          return t == null && n == null && !r("justknobx")._("9035")
            ? this.legacyOggBlobToWAVBlob(this.oggBlob, 1)
            : this.oggBlobToWAVBlob(this.oggBlob);
        }),
        (t.legacyOggBlobToWAVBlob = function (t, a) {
          var e = this;
          a === void 0 && (a = 2);
          var i = a;
          return new (m || (m = n("Promise")))(function (n, a) {
            var l = !1,
              s = function (r) {
                if (!l)
                  if (r.data == null) {
                    l = !0;
                    for (
                      var t = function (t) {
                          d.forEach(function (e) {
                            for (var n = e[t] || e[0], r = 0; r < n.length; r++)
                              m.push(n[r]);
                          });
                        },
                        o = 0;
                      o < i;
                      o++
                    )
                      t(o);
                    var a = e.legacyEncodeWAV(m, _, i),
                      s = new Blob([a.readByteArrayView()], { type: p });
                    (S(), n(s));
                  } else (d.push(r.data), (i = d[0].length));
              },
              c = o("WAOpusRecorderWorkerClient").getOpusDecoderWorker(s),
              d = [],
              m = [],
              _ = v(),
              f = { outputBufferSampleRate: _.sampleRate, bufferLength: 4096 },
              g = c.getWorker();
            ((g.onerror = function (e) {
              (e.preventDefault(),
                !l &&
                  ((l = !0),
                  S(),
                  g.terminate(),
                  a(
                    r("err")(
                      "OggOpusPlayer: decoder worker error: " + e.message,
                    ),
                  )));
            }),
              L(c, { command: "decode-init", config: f }),
              o("WABlobToArrayBuffer")
                .blobToArrayBuffer(t)
                .then(function (e) {
                  (L(c, { command: "decode", pages: new Uint8Array(e) }),
                    L(c, { command: "decode-done" }));
                })
                .catch(function (e) {
                  o("WALogger").WARN(
                    u ||
                      (u = babelHelpers.taggedTemplateLiteralLoose([
                        "Player::oggBlobToWAVBlob error: ",
                        "",
                      ])),
                    e,
                  );
                }));
          });
        }),
        (t.legacyEncodeWAV = function (t, n, r) {
          var e = new (o("WABinary").Binary)(void 0, !0);
          (e.ensureCapacity(44 + t.length * 2),
            e.writeString("RIFF"),
            e.writeUint32(36 + t.length * 2),
            e.writeString("WAVE"),
            e.writeString("fmt "),
            e.writeUint32(16),
            e.writeUint16(1),
            e.writeUint16(r),
            e.writeUint32(n.sampleRate),
            e.writeUint32(n.sampleRate * r * 2),
            e.writeUint16(r * 2),
            e.writeUint16(16),
            e.writeString("data"),
            e.writeUint32(t.length * 2));
          for (var a = 0; a < t.length; a++) {
            var i = Math.max(-1, Math.min(t[a], 1));
            ((i *= i > 0 ? 32767 : 32768), e.writeInt16(Math.floor(i)));
          }
          return e;
        }),
        (t.oggBlobToWAVBlob = function (t) {
          var e = this.$1,
            a = e.maxDurationMs,
            i = e.timeoutMs;
          return new (m || (m = n("Promise")))(function (e, n) {
            var l = v(),
              s = Math.min(l.sampleRate, h);
            S();
            var u = a != null ? Math.max(0, Math.floor((s * a) / 1e3)) : 1 / 0,
              m = [],
              _ = 0,
              f = 1,
              C = !1,
              b = null,
              R = function (t) {
                C ||
                  ((C = !0),
                  b != null && window.clearTimeout(b),
                  D.getWorker().terminate(),
                  t());
              },
              k = function (t) {
                R(function () {
                  return n(r("err")("OggOpusPlayer: " + t));
                });
              },
              I = function () {
                R(function () {
                  try {
                    e(new Blob([E(m, _, f, s)], { type: p }));
                  } catch (e) {
                    n(e);
                  }
                });
              },
              T = function (t) {
                if (!C) {
                  var e = t.data;
                  if (e == null) {
                    I();
                    return;
                  }
                  if (!(e.length === 0 || _ >= u)) {
                    m.length === 0 && (f = Math.min(e.length, y));
                    var n = Math.min(e[0].length, u - _);
                    (m.push(
                      Array.from({ length: f }, function (t, r) {
                        var o;
                        return ((o = e[r]) != null ? o : e[0]).subarray(0, n);
                      }),
                    ),
                      (_ += n));
                  }
                }
              },
              D = o("WAOpusRecorderWorkerClient").getOpusDecoderWorker(T),
              x = D.getWorker();
            ((x.onerror = function (e) {
              (e.preventDefault(),
                _ > 0
                  ? (o("WALogger").WARN(
                      c ||
                        (c = babelHelpers.taggedTemplateLiteralLoose([
                          "Player::oggBlobToWAVBlob keeps the audio decoded before: ",
                          "",
                        ])),
                      e.message,
                    ),
                    I())
                  : k("decoder worker error: " + e.message));
            }),
              (x.onmessageerror = function () {
                return k("decoder worker message error");
              }),
              i != null &&
                (b = window.setTimeout(function () {
                  return k("decode timed out");
                }, i)),
              L(D, {
                command: "decode-init",
                config: {
                  outputBufferSampleRate: s,
                  bufferLength: g,
                  maxOutputFrames: Number.isFinite(u) ? u : void 0,
                },
              }),
              o("WABlobToArrayBuffer")
                .blobToArrayBuffer(t)
                .then(function (e) {
                  C ||
                    (L(D, { command: "decode", pages: new Uint8Array(e) }),
                    L(D, { command: "decode-done" }));
                })
                .catch(function (e) {
                  (o("WALogger").WARN(
                    d ||
                      (d = babelHelpers.taggedTemplateLiteralLoose([
                        "Player::oggBlobToWAVBlob error: ",
                        "",
                      ])),
                    e,
                  ),
                    k("could not read the blob"));
                }));
          });
        }),
        e
      );
    })();
    function L(e, t) {
      e.postMessage(t);
    }
    function E(e, t, n, r) {
      var o = t * n * f,
        a = new ArrayBuffer(_ + o),
        i = new DataView(a);
      (I(i, 0, "RIFF"),
        i.setUint32(4, 36 + o, !0),
        I(i, 8, "WAVE"),
        I(i, 12, "fmt "),
        i.setUint32(16, 16, !0),
        i.setUint16(20, 1, !0),
        i.setUint16(22, n, !0),
        i.setUint32(24, r, !0),
        i.setUint32(28, r * n * f, !0),
        i.setUint16(32, n * f, !0),
        i.setUint16(34, 8 * f, !0),
        I(i, 36, "data"),
        i.setUint32(40, o, !0));
      var l = new Int16Array(a, _),
        s = 0;
      for (var u of e)
        for (var c = u[0].length, d = 0; d < c; d++)
          for (var m = 0; m < n; m++) l[s++] = k(u[m][d]);
      return a;
    }
    function k(e) {
      var t = Math.max(-1, Math.min(e, 1));
      return Math.floor(t * (t > 0 ? 32767 : 32768));
    }
    function I(e, t, n) {
      for (var r = 0; r < n.length; r++) e.setUint8(t + r, n.charCodeAt(r));
    }
    l.default = R;
  },
  98,
);
